// dsdoc/foundations.jsx — Colors, Typography, Spacing, Iconography.
(function () {
  const I = window.PortfolioIcons;
  const { DocSection, Mono, SubLabel, Grid, Swatch, Tile, SpecRow } = window.DSHelpers;

  // ============ COLORS ============
  const BRAND = [
    { name: 'Orange Primary', token: '--orange-primary', hex: '#ff6b35', onDark: true },
    { name: 'Orange Glow', token: '--orange-glow', hex: '#ff8c42', onDark: true },
    { name: 'Orange Deep', token: '--orange-deep', hex: '#e85420', onDark: true },
    { name: 'Cyan Accent', token: '--cyan-accent', hex: '#00d9ff', onDark: true },
    { name: 'Cyan Deep', token: '--cyan-deep', hex: '#00aecc', onDark: true },
  ];
  const SURFACES = [
    { name: 'Background', token: '--bg', hex: '#0a0a0a', border: true },
    { name: 'Card', token: '--surface-card', hex: '#121212', border: true },
    { name: 'Raised', token: '--surface-raised', hex: '#1a1a1a', border: true },
    { name: 'Inset', token: '--surface-inset', hex: '#1f1f1f', border: true },
    { name: 'Border Strong', token: '--border-strong', hex: '#2a2a2a', border: true },
  ];
  const NEUTRALS = [
    { name: 'White', token: '--white', hex: '#ffffff' },
    { name: 'Zinc 300', token: '--zinc-300', hex: '#d4d4d8' },
    { name: 'Zinc 400', token: '--zinc-400', hex: '#a1a1aa', onDark: true },
    { name: 'Zinc 500', token: '--zinc-500', hex: '#71717a', onDark: true },
    { name: 'Zinc 600', token: '--zinc-600', hex: '#52525b', onDark: true },
    { name: 'Zinc 700', token: '--zinc-700', hex: '#3f3f46', onDark: true, border: true },
  ];
  const SEMANTIC = [
    { name: 'Success', token: '--success', hex: '#22c55e', onDark: true },
    { name: 'Error', token: '--error', hex: '#ef4444', onDark: true },
  ];

  function ColorsSection() {
    const { Badge } = window.ArcadeDesignSystem_ac4478;
    return (
      <DocSection id="colores" tone="orange"
        icon={<I.bolt size={24} />} title="PALETA_CROMÁTICA"
        trailing={<Badge variant="muted" tone="orange">18 TOKENS</Badge>}
        lead={<>Negro casi absoluto encendido por dos energías: un <b style={{ color: 'var(--orange-primary)' }}>naranja</b> primario y un <b style={{ color: 'var(--cyan-accent)' }}>cian</b> eléctrico. El texto sobre relleno naranja o cian es siempre <code>#000</code>.</>}>
        <SubLabel tone="orange">MARCA · ENERGÍA</SubLabel>
        <Grid min={180} style={{ marginBottom: 30 }}>
          {BRAND.map((c) => <Swatch key={c.token} {...c} />)}
        </Grid>

        <SubLabel tone="orange">SUPERFICIES · NEGRO ESTRATIFICADO</SubLabel>
        <Grid min={180} style={{ marginBottom: 30 }}>
          {SURFACES.map((c) => <Swatch key={c.token} {...c} />)}
        </Grid>

        <SubLabel tone="cyan">NEUTRALES · RAMPA ZINC</SubLabel>
        <Grid min={150} style={{ marginBottom: 30 }}>
          {NEUTRALS.map((c) => <Swatch key={c.token} {...c} tone="cyan" />)}
        </Grid>

        <SubLabel tone="cyan">SEMÁNTICOS · ESTADO</SubLabel>
        <Grid min={180}>
          {SEMANTIC.map((c) => <Swatch key={c.token} {...c} tone="cyan" />)}
        </Grid>
      </DocSection>
    );
  }

  // ============ TYPOGRAPHY ============
  const SCALE = [
    { token: '--text-7xl', px: 72, sample: 'SERGI', note: 'Nombre hero (desktop)', font: 'display' },
    { token: '--text-6xl', px: 60, sample: 'Nivel 42', note: 'Nombre hero', font: 'display' },
    { token: '--text-5xl', px: 48, sample: 'XP 85%', note: 'Números de nivel', font: 'display' },
    { token: '--text-4xl', px: 36, sample: 'Headline', note: 'Display grande', font: 'display' },
    { token: '--text-3xl', px: 30, sample: 'Subtítulo', note: 'Display medio', font: 'display' },
    { token: '--text-2xl', px: 24, sample: 'REGISTRO_EXPERIENCIA', note: 'Cabeceras de sección', font: 'display' },
    { token: '--text-xl', px: 20, sample: 'Título de tarjeta', note: 'Títulos de tarjeta', font: 'display' },
    { token: '--text-lg', px: 18, sample: 'Párrafo destacado de introducción.', note: 'Lead', font: 'sans' },
    { token: '--text-base', px: 16, sample: 'Cuerpo de texto principal del sistema.', note: 'Cuerpo', font: 'sans' },
    { token: '--text-sm', px: 14, sample: 'UI secundaria y texto pequeño.', note: 'UI secundaria', font: 'sans' },
    { token: '--text-xs', px: 12, sample: 'ETIQUETA_MONO', note: 'Labels mono · badges', font: 'mono' },
    { token: '--text-2xs', px: 11, sample: 'NOTA_AL_PIE', note: 'Mínimo', font: 'mono' },
  ];

  function FamilyCard({ name, role, family, weights, specimen, tone }) {
    const { Card } = window.ArcadeDesignSystem_ac4478;
    const accent = tone === 'cyan' ? 'var(--cyan-accent)' : 'var(--orange-primary)';
    return (
      <Card tone={tone} padding={28} interactive={false} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
          <div>
            <div style={{ fontFamily: family, fontWeight: 700, fontSize: 34, color: 'var(--text-strong)', lineHeight: 1 }}>{name}</div>
            <Mono color={accent} size={12} style={{ display: 'block', marginTop: 8 }}>{role}</Mono>
          </div>
          <Mono color="var(--text-faint)" size={12} style={{ textTransform: 'none' }}>{family.split(',')[0].replace(/'/g, '')}</Mono>
        </div>
        <div style={{ fontFamily: family, fontSize: 30, lineHeight: 1.25, color: 'var(--text-body)' }}>{specimen}</div>
        <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', paddingTop: 16, borderTop: '1px solid var(--border)' }}>
          {weights.map((w) => (
            <div key={w.w} style={{ fontFamily: family, fontWeight: w.w, fontSize: 22, color: 'var(--text-strong)' }}>
              Aa<Mono size={10} color="var(--text-muted)" style={{ display: 'block', fontWeight: 400 }}>{w.label} {w.w}</Mono>
            </div>
          ))}
        </div>
      </Card>
    );
  }

  function TypographySection() {
    const { Card, Badge } = window.ArcadeDesignSystem_ac4478;
    const fam = (f) => f === 'display' ? 'var(--font-display)' : f === 'mono' ? 'var(--font-mono)' : 'var(--font-sans)';
    return (
      <DocSection id="tipografia" tone="cyan"
        icon={<I.code size={24} />} title="ESCALA_TIPOGRÁFICA"
        trailing={<Badge variant="muted" tone="cyan">2 FAMILIAS</Badge>}
        lead={<><b style={{ color: 'var(--text-strong)' }}>Rajdhani</b> es la voz display/HUD — cabeceras, números y labels en mayúsculas con tracking <code>0.08em</code>. <b style={{ color: 'var(--text-strong)' }}>Inter</b> sostiene el cuerpo y los párrafos.</>}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16, marginBottom: 30 }}>
          <FamilyCard name="Rajdhani" role="DISPLAY · MONO · NÚMEROS" family="var(--font-display)" tone="orange"
            specimen="HUD condensado, técnico y nervioso." weights={[{ w: 400, label: 'Reg' }, { w: 500, label: 'Med' }, { w: 600, label: 'Semi' }, { w: 700, label: 'Bold' }]} />
          <FamilyCard name="Inter" role="CUERPO · UI · PÁRRAFOS" family="var(--font-sans)" tone="cyan"
            specimen="Legible y neutro para leer en oscuro." weights={[{ w: 400, label: 'Reg' }, { w: 500, label: 'Med' }, { w: 600, label: 'Semi' }, { w: 700, label: 'Bold' }]} />
        </div>

        <SubLabel tone="orange">ESCALA · 11 → 72 px</SubLabel>
        <Card tone="orange" padding={8} interactive={false}>
          {SCALE.map((s, i) => (
            <div key={s.token} style={{ display: 'flex', alignItems: 'baseline', gap: 18, padding: '14px 18px',
              borderBottom: i === SCALE.length - 1 ? 'none' : '1px solid var(--border)' }}>
              <Mono color="var(--orange-primary)" size={12} style={{ minWidth: 44, textAlign: 'right' }}>{s.px}</Mono>
              <span style={{ fontFamily: fam(s.font), fontSize: Math.min(s.px, 40),
                fontWeight: s.font === 'sans' ? 400 : 700,
                letterSpacing: s.font === 'mono' ? '0.08em' : s.font === 'display' ? '0.01em' : 0,
                textTransform: s.font === 'mono' ? 'uppercase' : 'none',
                color: 'var(--text-strong)', lineHeight: 1.1, flex: 1, minWidth: 0,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.sample}</span>
              <Mono color="var(--cyan-accent)" size={11} style={{ textTransform: 'none', letterSpacing: '0.02em', minWidth: 92, textAlign: 'right' }}>{s.token}</Mono>
              <Mono color="var(--text-faint)" size={11} style={{ minWidth: 150, textAlign: 'right', textTransform: 'none' }}>{s.note}</Mono>
            </div>
          ))}
        </Card>
      </DocSection>
    );
  }

  // ============ SPACING ============
  const SPACE = [
    { token: '--space-1', v: 4 }, { token: '--space-2', v: 8 }, { token: '--space-3', v: 12 },
    { token: '--space-4', v: 16, note: 'gutter bento' }, { token: '--space-5', v: 20 },
    { token: '--space-6', v: 24, note: 'padding compacto' }, { token: '--space-8', v: 32 },
    { token: '--space-10', v: 40 }, { token: '--space-12', v: 48, note: 'padding hero' },
    { token: '--space-16', v: 64 }, { token: '--space-20', v: 80 },
  ];
  const RADII = [
    { token: '--radius-sm', v: 6, note: 'controles pequeños' },
    { token: '--radius-md', v: 8, note: 'botones · inputs' },
    { token: '--radius-lg', v: 10, note: 'tarjetas' },
    { token: '--radius-xl', v: 16, note: 'paneles' },
    { token: '--radius-full', v: 9999, note: 'pills · dots', display: '∞' },
  ];

  function SpacingSection() {
    const { Card, Badge } = window.ArcadeDesignSystem_ac4478;
    return (
      <DocSection id="espaciado" tone="orange"
        icon={<I.briefcase size={24} />} title="REJILLA_ESPACIADO"
        trailing={<Badge variant="muted" tone="orange">BASE 4PX</Badge>}
        lead={<>Todo se alinea a una malla de <code>4px</code>. El layout bento usa 12 columnas con gutter de <code>16px</code> y padding generoso de 24–48px por tarjeta.</>}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
          <Card tone="orange" padding={24} interactive={false}>
            <SubLabel tone="orange">ESCALA DE ESPACIADO</SubLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {SPACE.map((s) => (
                <div key={s.token} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <Mono color="var(--orange-primary)" size={12} style={{ minWidth: 36, textAlign: 'right' }}>{s.v}</Mono>
                  <div style={{ height: 14, width: s.v, background: 'linear-gradient(90deg, var(--orange-primary), var(--orange-glow))',
                    borderRadius: 3, flexShrink: 0, boxShadow: 'var(--glow-orange-sm)' }}></div>
                  <Mono color="var(--cyan-accent)" size={11} style={{ textTransform: 'none', letterSpacing: '0.02em' }}>{s.token}</Mono>
                  {s.note && <Mono color="var(--text-faint)" size={11} style={{ marginLeft: 'auto' }}>{s.note}</Mono>}
                </div>
              ))}
            </div>
          </Card>

          <Card tone="cyan" padding={24} interactive={false}>
            <SubLabel tone="cyan">RADIOS DE BORDE</SubLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {RADII.map((r) => (
                <div key={r.token} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 44, height: 44, flexShrink: 0, background: 'var(--surface-inset)',
                    border: '1px solid var(--border-strong)', borderTopLeftRadius: r.v, borderTopRightRadius: r.v }}></div>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--text-strong)' }}>{r.display || r.v + 'px'}</span>
                  <Mono color="var(--cyan-accent)" size={11} style={{ textTransform: 'none', letterSpacing: '0.02em' }}>{r.token}</Mono>
                  <Mono color="var(--text-faint)" size={11} style={{ marginLeft: 'auto' }}>{r.note}</Mono>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div style={{ marginTop: 16 }}>
          <Card tone="orange" padding={24} interactive={false}>
            <SubLabel tone="orange">LAYOUT · BENTO 12 COLUMNAS · GUTTER 16PX · MAX 1280PX</SubLabel>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 8 }}>
              {[8, 4, 3, 3, 6, 12].map((span, i) => (
                <div key={i} style={{ gridColumn: `span ${span}`, height: 46, borderRadius: 6,
                  background: i % 2 ? 'rgba(0,217,255,0.10)' : 'rgba(255,107,53,0.12)',
                  border: `1px solid ${i % 2 ? 'rgba(0,217,255,0.4)' : 'rgba(255,107,53,0.4)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Mono size={11} color={i % 2 ? 'var(--cyan-accent)' : 'var(--orange-primary)'}>{span} COL</Mono>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </DocSection>
    );
  }

  // ============ ICONOGRAPHY ============
  const ICON_NAMES = ['mail', 'download', 'bolt', 'briefcase', 'verified', 'code', 'check', 'arrowLeft', 'phone', 'pin', 'externalLink', 'github', 'linkedin'];

  function IconographySection() {
    const { Badge } = window.ArcadeDesignSystem_ac4478;
    return (
      <DocSection id="iconografia" tone="cyan"
        icon={<I.verified size={24} />} title="ICONOGRAFÍA"
        trailing={<Badge variant="muted" tone="cyan">{ICON_NAMES.length} GLIFOS</Badge>}
        lead={<>Iconos estilo Heroicons <b style={{ color: 'var(--text-strong)' }}>outline</b> — grid de 24px, <code>stroke-width: 2</code>, cabos redondeados y <code>currentColor</code>. GitHub y LinkedIn van como glifos rellenos.</>}>
        <Grid min={150}>
          {ICON_NAMES.map((name) => {
            const Glyph = I[name];
            const isBrand = name === 'github' || name === 'linkedin';
            return (
              <div key={name} style={{ background: 'var(--surface-card)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)', padding: '26px 16px 16px', display: 'flex', flexDirection: 'column',
                alignItems: 'center', gap: 16 }}>
                <span style={{ color: isBrand ? 'var(--cyan-accent)' : 'var(--orange-primary)', display: 'inline-flex' }}>
                  <Glyph size={28} />
                </span>
                <Mono color="var(--text-muted)" size={11} style={{ textTransform: 'none', letterSpacing: '0.01em' }}>{name}</Mono>
              </div>
            );
          })}
        </Grid>
        <div style={{ marginTop: 16, display: 'flex', gap: 22, flexWrap: 'wrap', alignItems: 'center',
          padding: '16px 20px', background: 'var(--surface-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)' }}>
          <Mono color="var(--text-muted)">TAMAÑOS_UTILIZADOS</Mono>
          {[16, 18, 20, 24, 28].map((sz) => (
            <span key={sz} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--cyan-accent)' }}>
              <I.bolt size={sz} />
              <Mono color="var(--text-faint)" size={11}>{sz}px</Mono>
            </span>
          ))}
        </div>
      </DocSection>
    );
  }

  window.DSFoundations = { ColorsSection, TypographySection, SpacingSection, IconographySection };
})();
