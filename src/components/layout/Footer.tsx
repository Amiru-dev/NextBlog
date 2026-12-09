export function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--color-rule)" }}>
      <div className="container" style={{ paddingTop: "var(--space-xl)", paddingBottom: "var(--space-xl)" }}>
        <p className="brand" style={{ marginBottom: "var(--space-sm)" }}>NextBlog</p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "var(--space-sm)", color: "var(--color-muted)", font: "500 var(--text-sm)/1.6 var(--font-display)", fontVariationSettings: '"opsz" 12' }}>
          <span>© 2026 NextBlog. A quieter corner of the internet.</span>
          <span>Independent writing, at your own pace.</span>
        </div>
      </div>
    </footer>
  );
}
