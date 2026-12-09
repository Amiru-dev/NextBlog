"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform float uDark;
  uniform float uScroll;
  uniform float uMotion;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);

    // 24fps quantized analog film grain
    float frame = floor(uTime * 24.0) * uMotion;
    vec2 grainCoord = floor(gl_FragCoord.xy * 0.85) + vec2(frame * 17.3, frame * 31.7);
    float grain = (hash12(grainCoord) - 0.5);

    // Soft anamorphic projector spotlight following pointer + subtle scroll drift
    vec2 lightPos = uPointer + vec2(0.0, sin(uScroll * 0.0015) * 0.06);
    float dist = length((uv - lightPos) * aspect);
    float glow = exp(-dist * 2.4);

    // Soft lens vignette
    vec2 centered = (uv - 0.5) * aspect;
    float vig = smoothstep(0.35, 1.25, length(centered));

    // Light mode: warm celluloid paper + subtle emerald/amber projector kiss
    // Dark mode: deep screening room + silver-halide grain + soft spotlight
    vec3 lightGlowCol = vec3(0.28, 0.58, 0.42);
    vec3 darkGlowCol = vec3(0.32, 0.65, 0.48);
    vec3 glowCol = mix(lightGlowCol, darkGlowCol, uDark);

    vec3 vigCol = mix(vec3(0.18, 0.16, 0.14), vec3(0.02, 0.02, 0.03), uDark);
    vec3 grainCol = mix(vec3(0.15, 0.14, 0.12), vec3(0.88, 0.90, 0.86), uDark);

    float grainStrength = mix(0.028, 0.042, uDark);
    float glowStrength = mix(0.035, 0.075, uDark);
    float vigStrength = mix(0.055, 0.24, uDark);

    vec3 color = vec3(0.0);
    float alpha = 0.0;

    color += glowCol * glow * glowStrength;
    alpha += glow * glowStrength;

    color = mix(color, vigCol, vig * vigStrength);
    alpha = max(alpha, vig * vigStrength);

    color += grainCol * abs(grain) * grainStrength;
    alpha += abs(grain) * grainStrength * 0.85;

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.45));
  }
`;

export function CinemaBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const getIsDark = () => document.documentElement.dataset.theme === "dark" ? 1 : 0;

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uPointer: { value: new THREE.Vector2(0.5, 0.45) },
      uDark: { value: getIsDark() },
      uScroll: { value: window.scrollY },
      uMotion: { value: reducedMotion ? 0 : 1 },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });

    const quad = new THREE.Mesh(geometry, material);
    scene.add(quad);

    const targetPointer = new THREE.Vector2(0.5, 0.45);
    let targetDark = getIsDark();

    const onPointerMove = (e: PointerEvent) => {
      targetPointer.set(
        e.clientX / Math.max(window.innerWidth, 1),
        1 - e.clientY / Math.max(window.innerHeight, 1)
      );
    };

    const onScroll = () => {
      uniforms.uScroll.value = window.scrollY;
    };

    const onResize = () => {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    };

    const themeObserver = new MutationObserver(() => {
      targetDark = getIsDark();
      if (reducedMotion) {
        uniforms.uDark.value = targetDark;
        renderer.render(scene, camera);
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = () => {
      if (document.hidden) {
        rafId = 0;
        return;
      }
      uniforms.uTime.value = (performance.now() - startTime) / 1000;
      uniforms.uPointer.value.lerp(targetPointer, 0.05);
      uniforms.uDark.value += (targetDark - uniforms.uDark.value) * 0.08;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };

    const onVisibility = () => {
      if (!document.hidden && !reducedMotion && !rafId) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    if (reducedMotion) {
      renderer.render(scene, camera);
    } else {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      themeObserver.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="cinema-backdrop"
    />
  );
}
