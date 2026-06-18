// dsdoc/helpers.jsx — shared documentation primitives for the Arcade DS doc page.
(function () {
  const I = window.PortfolioIcons;

  // ---- DocSection: SectionHeader + lead text + body, with an anchor id ----
  function DocSection({ id, icon, title, tone = 'orange', trailing, lead, children }) {
    const { SectionHeader } = window.ArcadeDesignSystem_ac4478;
    return (
      <section className="doc-section" id={id}>
        <SectionHeader icon={icon} title={title} tone={tone} trailing={trailing} />
        {lead && <p className="doc-lead">{lead}</p>}
        {children}
      </section>
    );
  }

  // ---- Mono label (uppercase HUD caption) ----
  function Mono({ children, color = 'var(--text-muted)', size = 12, style = {} }) {
    return (
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: size, fontWeight: 600,
        letterSpacing: '0.08em', textTransform: 'uppercase', color, ...style }}>
        {children}
      </span>
    );
  }

  // ---- SubLabel: small "// LABEL" caption above a block ----
  function SubLabel({ children, tone = 'orange', style = {} }) {
    const accent = tone === 'cyan' ? 'var(--cyan-accent)' : 'var(--orange-primary)';
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, ...style }}>
        <span style={{ width: 6, height: 6, borderRadius: 9999, background: accent }}></span>
        <Mono color="var(--text-body)">{children}</Mono>
      </div>
    );
  }

  // ---- Grid: simple responsive auto-fill grid ----
  function Grid({ min = 220, gap = 16, children, style = {} }) {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))`, gap, ...style }}>
        {children}
      </div>
    );
  }

  // ---- Swatch: a color chip with name, var token and hex ----
  function Swatch({ name, token, hex, tone = 'orange', onDark = false, border = false }) {
    const accent = tone === 'cyan' ? 'var(--cyan-accent)' : 'var(--orange-primary)';
    return (
      <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
        <div style={{ height: 84, background: hex, position: 'relative',
          borderBottom: border ? '1px solid var(--border-strong)' : 'none' }}>
          {onDark && <span style={{ position: 'absolute', right: 10, bottom: 8, fontFamily: 'var(--font-mono)',
            fontSize: 11, letterSpacing: '0.06em', color: 'rgba(255,255,255,0.35)' }}>Aa</span>}
        </div>
        <div style={{ padding: '12px 14px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15,
            color: 'var(--text-strong)', letterSpacing: '0.01em' }}>{name}</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 6, gap: 8 }}>
            <Mono color="var(--cyan-accent)" size={11} style={{ letterSpacing: '0.02em', textTransform: 'none' }}>{token}</Mono>
            <Mono color="var(--text-muted)" size={11} style={{ letterSpacing: '0.04em' }}>{hex}</Mono>
          </div>
        </div>
      </div>
    );
  }

  // ---- Tile: a bordered demo cell with a top mono caption ----
  function Tile({ label, tone = 'orange', center = true, pad = 24, minH = 0, children, style = {} }) {
    return (
      <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)', overflow: 'hidden', ...style }}>
        {label && (
          <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)' }}>
            <Mono color="var(--text-muted)" size={11}>{label}</Mono>
          </div>
        )}
        <div style={{ padding: pad, minHeight: minH, display: 'flex', flexWrap: 'wrap', gap: 14,
          alignItems: 'center', justifyContent: center ? 'center' : 'flex-start' }}>
          {children}
        </div>
      </div>
    );
  }

  // ---- SpecRow: label / value line for token specs ----
  function SpecRow({ swatch, name, token, value, last }) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 0',
        borderBottom: last ? 'none' : '1px solid var(--border)' }}>
        {swatch}
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15,
          color: 'var(--text-strong)', minWidth: 90 }}>{name}</span>
        <Mono color="var(--cyan-accent)" size={12} style={{ textTransform: 'none', letterSpacing: '0.02em' }}>{token}</Mono>
        <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontWeight: 700,
          fontSize: 13, color: 'var(--orange-primary)' }}>{value}</span>
      </div>
    );
  }

  // ---- Hero / page header ----
  function Hero() {
    const { Badge } = window.ArcadeDesignSystem_ac4478;
    return (
      <header style={{ paddingTop: 56, paddingBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
          <Badge variant="filled" tone="orange" glow>
            <span className="arcade-pulse" style={{ width: 7, height: 7, borderRadius: 9999, background: '#000' }}></span>
            v1.0 · EN LÍNEA
          </Badge>
          <Badge variant="outline" tone="cyan">DOCUMENTACIÓN_VISUAL</Badge>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16, alignItems: 'stretch' }}>
          <div style={{ gridColumn: 'span 8', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Mono color="var(--text-muted)" size={14} style={{ marginBottom: 14 }}>// SISTEMA_DE_DISEÑO</Mono>
            <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: 'clamp(44px, 6vw, 72px)', lineHeight: 1.02, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
              <span style={{ color: 'var(--orange-primary)', textShadow: 'var(--text-glow-orange)' }}>ARCADE</span>{' '}
              <span style={{ color: 'var(--white)' }}>DESIGN</span><br />
              <span style={{ color: 'var(--white)' }}>SYSTEM</span>
            </h1>
            <p style={{ margin: '20px 0 0', maxWidth: 560, fontSize: 18, lineHeight: 1.6, color: 'var(--text-body)' }}>
              La referencia viva del HUD que da vida a mi portfolio. Una guía de los <b style={{ color: 'var(--text-strong)' }}>tokens</b> y{' '}
              <b style={{ color: 'var(--text-strong)' }}>componentes</b> — color, tipografía, espaciado, iconografía y estados —
              construida íntegramente con el propio sistema.
            </p>
          </div>

          <div style={{ gridColumn: 'span 4', background: 'var(--surface-card)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)', padding: 28, display: 'flex', flexDirection: 'column', gap: 18,
            alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
            <img src="assets/logo-mark.svg" alt="Monograma SL" style={{ width: 96, height: 96 }} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20,
                letterSpacing: '0.1em', textTransform: 'uppercase', lineHeight: 1.15, whiteSpace: 'nowrap' }}>
                <span style={{ color: 'var(--orange-primary)' }}>SERGI</span>{' '}
                <span style={{ color: 'var(--white)' }}>LOZANO</span>
              </div>
              <Mono color="var(--text-muted)" size={12} style={{ display: 'block', marginTop: 8 }}>RANK_BADGE · MONOGRAMA_SL</Mono>
            </div>
            <div style={{ display: 'flex', gap: 18, width: '100%', justifyContent: 'center',
              paddingTop: 16, borderTop: '1px solid var(--border)' }}>
              <div><div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 26, color: 'var(--orange-primary)', textShadow: 'var(--text-glow-orange)', lineHeight: 1 }}>8</div><Mono size={11} style={{ display: 'block', marginTop: 4 }}>COMPONENTES</Mono></div>
              <div><div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 26, color: 'var(--cyan-accent)', textShadow: 'var(--text-glow-cyan)', lineHeight: 1 }}>5</div><Mono size={11} style={{ display: 'block', marginTop: 4 }}>GRUPOS_TOKEN</Mono></div>
              <div><div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 26, color: 'var(--white)', lineHeight: 1 }}>2</div><Mono size={11} style={{ display: 'block', marginTop: 4 }}>TIPOGRAFÍAS</Mono></div>
            </div>
          </div>
        </div>
      </header>
    );
  }

  window.DSHelpers = { DocSection, Mono, SubLabel, Grid, Swatch, Tile, SpecRow, Hero };
})();
