"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import * as THREE from "three";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const STAGE_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  uniform float uTime;
  uniform vec2 uPointer;

  void main() {
    vUv = uv;
    vNormal = normal;
    vec3 pos = position;
    float wave = sin(pos.x * 2.2 + uTime * 0.9) * cos(pos.y * 2.0 + uTime * 0.7) * 0.035;
    pos.z += wave;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const STAGE_FRAGMENT = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uDark;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = uv - 0.5;

    // Anamorphic light beam + editorial horizon
    float t = uTime * 0.18;
    float n = fbm(uv * 3.2 + vec2(t, -t * 0.6));
    float n2 = fbm(uv * 6.0 - vec2(t * 0.7, t * 0.4) + n * 0.8);

    // Interactive projector beam
    vec2 beamOrigin = vec2(0.5 + uPointer.x * 0.22, 0.52 + uPointer.y * 0.18);
    float beam = exp(-length((uv - beamOrigin) * vec2(0.85, 1.8)) * 3.1);
    float streak = exp(-abs(uv.y - beamOrigin.y) * 14.0) * 0.45;

    // Crisp editorial grid/film gate lines
    float gateX = smoothstep(0.492, 0.496, abs(p.x));
    float gateY = smoothstep(0.488, 0.494, abs(p.y));
    float frameMask = max(gateX, gateY);

    vec3 paperLight = vec3(0.93, 0.91, 0.86);
    vec3 inkLight = vec3(0.14, 0.15, 0.18);
    vec3 accentLight = vec3(0.18, 0.52, 0.34);

    vec3 paperDark = vec3(0.08, 0.09, 0.11);
    vec3 inkDark = vec3(0.90, 0.89, 0.85);
    vec3 accentDark = vec3(0.32, 0.74, 0.52);

    vec3 base = mix(paperLight, paperDark, uDark);
    vec3 accent = mix(accentLight, accentDark, uDark);
    vec3 ink = mix(inkLight, inkDark, uDark);

    // Sculpted light & shadow
    vec3 accentWash = mix(accent * 0.5 + base * 0.6, accent * 0.85 + base * 0.25, uDark);
    vec3 col = mix(base, accentWash, smoothstep(0.35, 0.85, n2) * mix(0.42, 0.55, uDark));
    col += accent * (beam * mix(0.22, 0.45, uDark) + streak * mix(0.18, 0.35, uDark));

    // Subtle filmic horizon band
    float horizon = smoothstep(0.12, 0.0, abs(uv.y - 0.38 + (n - 0.5) * 0.08));
    col = mix(col, ink, horizon * mix(0.12, 0.09, uDark));

    // Soft vignette inside the 3D frame
    float vig = smoothstep(0.25, 0.75, length(p));
    col = mix(col, mix(vec3(0.86, 0.84, 0.80), vec3(0.03, 0.03, 0.04), uDark), vig * mix(0.18, 0.45, uDark));

    // Fine 24fps grain
    float g = (hash(uv * 400.0 + floor(uTime * 24.0)) - 0.5) * 0.04;
    col += g;

    // Hairline gate border
    col = mix(col, ink, frameMask * mix(0.22, 0.25, uDark));

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function HeroStage3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false
  );
  const showFallback = reducedMotion || webglFailed;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setWebglFailed(true));
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(0, 0, 4.2);

    const getIsDark = () => (document.documentElement.dataset.theme === "dark" ? 1 : 0);

    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uDark: { value: getIsDark() },
    };

    // Main undulating 3D cinema canvas plane
    const planeGeo = new THREE.PlaneGeometry(3.4, 2.55, 32, 24);
    const planeMat = new THREE.ShaderMaterial({
      vertexShader: STAGE_VERTEX,
      fragmentShader: STAGE_FRAGMENT,
      uniforms,
    });
    const planeMesh = new THREE.Mesh(planeGeo, planeMat);
    scene.add(planeMesh);

    // Floating wireframe/editorial frame around the plane
    const edgesGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(3.48, 2.63, 0.08));
    const edgesMat = new THREE.LineBasicMaterial({
      color: getIsDark() ? 0xdad6ce : 0x22242a,
      transparent: true,
      opacity: 0.35,
    });
    const frameMesh = new THREE.LineSegments(edgesGeo, edgesMat);
    frameMesh.position.z = 0.08;
    scene.add(frameMesh);

    // Atmospheric projector dust motes
    const moteCount = 48;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * 4.4;
      motePositions[i * 3 + 1] = (Math.random() - 0.5) * 3.4;
      motePositions[i * 3 + 2] = 0.25 + Math.random() * 1.4;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      color: getIsDark() ? 0x7fd4a4 : 0x2f7d52,
      size: 0.032,
      transparent: true,
      opacity: 0.55,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    const targetPointer = new THREE.Vector2(0, 0);
    let targetDark = getIsDark();
    let isVisible = true;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetPointer.set(
        Math.max(-1, Math.min(1, nx)),
        Math.max(-1, Math.min(1, ny))
      );
    };

    const onPointerLeave = () => {
      targetPointer.set(0, 0);
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const themeObserver = new MutationObserver(() => {
      targetDark = getIsDark();
      edgesMat.color.setHex(targetDark ? 0xdad6ce : 0x22242a);
      moteMat.color.setHex(targetDark ? 0x7fd4a4 : 0x2f7d52);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = (performance.now() - startTime) / 1000;
      uniforms.uTime.value = t;
      uniforms.uPointer.value.lerp(targetPointer, 0.06);
      uniforms.uDark.value += (targetDark - uniforms.uDark.value) * 0.08;

      planeMesh.rotation.y = uniforms.uPointer.value.x * 0.14;
      planeMesh.rotation.x = -uniforms.uPointer.value.y * 0.1;
      frameMesh.rotation.y = uniforms.uPointer.value.x * 0.18;
      frameMesh.rotation.x = -uniforms.uPointer.value.y * 0.13;

      motes.rotation.y = Math.sin(t * 0.15) * 0.08 + uniforms.uPointer.value.x * 0.06;
      motes.position.y = Math.cos(t * 0.22) * 0.05;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      planeGeo.dispose();
      planeMat.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return (
    <figure className="cinema-stage" style={{ margin: 0 }}>
      <div ref={containerRef} className="cinema-stage-frame" role="img" aria-label="Interactive 3D light and paper projection">
        {showFallback && (
          <img
            src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1400&q=80"
            alt="An open notebook and pen on a wooden desk in daylight"
            width={1400}
            height={1050}
            loading="eager"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 45%" }}
          />
        )}
        <div className="cinema-stage-overlay" aria-hidden="true">
          <span className="cinema-reel-tag">REEL 01 · 24FPS</span>
          <span className="cinema-reel-tag">INTERACTIVE STAGE</span>
        </div>
      </div>
      <figcaption className="caption" style={{ marginTop: "var(--space-xs)", color: "var(--color-muted)", fontSize: "var(--text-sm)" }}>
        A live projection — move your cursor to shift the beam.
      </figcaption>
    </figure>
  );
}
