// dsdoc/composition.jsx — real-world composition examples built from the kit.
(function () {
  const I = window.PortfolioIcons;
  const { DocSection, Mono, SubLabel } = window.DSHelpers;

  function CompositionSection() {
    const { Card, Badge, Button, Progress, StatRow, SectionHeader } = window.ArcadeDesignSystem_ac4478;
    return (
      <DocSection id="composicion" tone="cyan"
        icon={<I.briefcase size={24} />} title="EJEMPLOS_DE_COMPOSICIÓN"
        trailing={<Badge variant="muted" tone="cyan">BENTO REAL</Badge>}
        lead={<>Los tokens y componentes ensamblados en patrones reales del portfolio: una mini-ficha hero, una entrada del registro de experiencia, una rama del árbol de habilidades y una llamada a la acción.</>}>

        {/* Hero mini + experience log row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16, marginBottom: 16 }}>
          {/* Hero mini card */}
          <Card tone="orange" padding={32} style={{ gridColumn: 'span 7' }}>
            <div style={{ position: 'absolute', top: 16, right: 16, display: 'flex', gap: 8 }}>
              <Badge variant="filled" tone="orange" glow>EN LÍNEA</Badge>
              <Badge variant="outline" tone="cyan">NIVEL 42</Badge>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <span className="arcade-pulse" style={{ width: 8, height: 8, borderRadius: 9999, background: 'var(--orange-primary)' }}></span>
              <Mono color="var(--text-muted)" size={13}>// DESARROLLADOR_FRONTEND</Mono>
            </div>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 48, lineHeight: 1.02, letterSpacing: '-0.02em' }}>
              <span style={{ color: 'var(--orange-primary)', textShadow: 'var(--text-glow-orange)' }}>SERGI</span>{' '}
              <span style={{ color: 'var(--white)' }}>LOZANO</span>
            </h3>
            <p style={{ margin: '14px 0 20px', fontSize: 16, lineHeight: 1.6, maxWidth: 460 }}>
              +3 años construyendo interfaces fluidas con React, Next.js y tecnologías frontend modernas.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Button variant="primary" tone="orange"><I.mail size={16} /> Contáctame</Button>
              <Button variant="outline" tone="orange"><I.download size={16} /> CV</Button>
              <Button variant="ghost" tone="orange" iconOnly aria-label="GitHub"><I.github size={20} /></Button>
              <Button variant="ghost" tone="cyan" iconOnly aria-label="LinkedIn"><I.linkedin size={20} /></Button>
            </div>
          </Card>

          {/* XP stat panel */}
          <Card tone="orange" xp={85} padding={24} style={{ gridColumn: 'span 5' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: 'var(--orange-primary)', display: 'inline-flex' }}><I.bolt size={18} /></span>
                  <Mono color="var(--text-body)" size={13}>Experiencia</Mono>
                </span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: 'var(--orange-primary)' }}>85%</span>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 48, fontWeight: 700, color: 'var(--orange-primary)', textShadow: 'var(--text-glow-orange)', lineHeight: 1 }}>42</div>
                <Mono color="var(--text-muted)" size={12} style={{ display: 'block', marginTop: 4, textTransform: 'none' }}>Nivel actual</Mono>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
                <StatRow label="Proyectos" value="27" icon={<I.verified size={16} />} />
                <StatRow label="Commits" value="3.2K" tone="cyan" icon={<I.code size={16} />} divider />
                <StatRow label="Años" value="3+" icon={<I.briefcase size={16} />} divider />
              </div>
            </div>
          </Card>
        </div>

        {/* Experience log entry */}
        <div style={{ marginBottom: 16 }}>
          <SectionHeader icon={<I.briefcase size={24} />} title="REGISTRO_EXPERIENCIA" tone="orange" />
          <Card tone="orange" padding={24}>
            <div style={{ position: 'absolute', top: 16, right: 16 }}>
              <Badge variant="muted" tone="orange">NIVEL 3</Badge>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <span style={{ color: 'var(--orange-primary)', display: 'inline-flex' }}><I.verified size={16} /></span>
              <Mono color="var(--text-muted)" size={12}>2025 - PRESENTE</Mono>
            </div>
            <h4 style={{ margin: '0 0 2px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 24, color: 'var(--text-strong)' }}>Prestige</h4>
            <p style={{ margin: '0 0 14px', color: 'var(--orange-primary)', fontWeight: 600 }}>Desarrollador Frontend</p>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <Mono color="var(--text-muted)" size={12}>XP GANADA</Mono>
                <Mono color="var(--orange-primary)" size={12}>95%</Mono>
              </div>
              <Progress value={95} tone="orange" height={6} glow />
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {['Interfaces para el sector hotelero con framework interno', 'Integraciones con AWS Cognito para login y gestión de usuarios'].map((a, i) => (
                <li key={i} style={{ display: 'flex', gap: 8, fontSize: 14, color: 'var(--text-body)', lineHeight: 1.5 }}>
                  <span style={{ color: 'var(--orange-primary)', flexShrink: 0 }}>▹</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Skill tree branch */}
        <div style={{ marginBottom: 16 }}>
          <Card tone="cyan" padding={32}>
            <SectionHeader icon={<I.code size={24} />} title="ÁRBOL_HABILIDADES" tone="cyan"
              trailing={<Badge variant="filled" tone="cyan">4 DESBLOQUEADAS</Badge>} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
              {[{ n: 'TypeScript', c: 'Lenguaje', g: '📘', v: 90 }, { n: 'Tailwind CSS', c: 'Estilos', g: '🎨', v: 92 }, { n: 'React/Next.js', c: 'Framework', g: '⚛️', v: 80 }, { n: 'HTML/CSS', c: 'Core', g: '🌐', v: 100 }].map((s) => (
                <div key={s.n} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 20 }}>{s.g}</span>
                      <span style={{ fontWeight: 600, color: 'var(--text-strong)' }}>{s.n}</span>
                      <Mono color="var(--text-faint)" size={12} style={{ textTransform: 'none' }}>• {s.c}</Mono>
                    </span>
                    <Mono color="var(--cyan-accent)" size={14}>{s.v}%</Mono>
                  </div>
                  <Progress value={s.v} tone="cyan" height={8} />
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* CTA card */}
        <Card tone="orange" accentBorder interactive={false} padding={56}
          style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          {/* inner radial glow */}
          <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
            background: 'radial-gradient(120% 90% at 50% -10%, rgba(255,107,53,0.16), rgba(255,107,53,0.04) 38%, transparent 65%)' }}></div>
          {/* HUD corner brackets */}
          {[['top', 'left'], ['top', 'right'], ['bottom', 'left'], ['bottom', 'right']].map(([v, h]) => (
            <span key={v + h} style={{ position: 'absolute', [v]: 14, [h]: 14, width: 18, height: 18, zIndex: 1,
              [`border${v[0].toUpperCase() + v.slice(1)}`]: '2px solid rgba(255,107,53,0.5)',
              [`border${h[0].toUpperCase() + h.slice(1)}`]: '2px solid rgba(255,107,53,0.5)',
              [`border${v === 'top' ? 'TopLeft' : 'BottomLeft'}Radius`]: h === 'left' ? 6 : 0,
              [`border${v === 'top' ? 'TopRight' : 'BottomRight'}Radius`]: h === 'right' ? 6 : 0 }}></span>
          ))}

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
              <Badge variant="filled" tone="orange" glow>
                <span className="arcade-pulse" style={{ width: 7, height: 7, borderRadius: 9999, background: '#000' }}></span>
                MISIÓN DISPONIBLE
              </Badge>
            </div>
            <Mono color="var(--text-muted)" size={13} style={{ display: 'block', marginBottom: 16 }}>// NUEVA_PARTIDA</Mono>
            <h3 style={{ margin: '0 auto', maxWidth: 640, fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: 46, lineHeight: 1.05, letterSpacing: '-0.01em', textTransform: 'uppercase', color: 'var(--white)' }}>
              ¿Listo para <span style={{ color: 'var(--orange-primary)', textShadow: 'var(--text-glow-orange)' }}>subir de nivel</span> tu proyecto?
            </h3>
            <p style={{ margin: '18px auto 28px', maxWidth: 520, fontSize: 17, lineHeight: 1.6, color: 'var(--text-body)' }}>
              Colaboremos y construyamos algo increíble juntos. Siempre abierto a nuevos desafíos y oportunidades.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button variant="primary" tone="orange" size="lg"><I.mail size={18} /> Enviar mensaje</Button>
              <Button variant="outline" tone="cyan" size="lg"><I.download size={18} /> Descargar CV</Button>
            </div>

            {/* meta row */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px 28px',
              marginTop: 32, paddingTop: 22, borderTop: '1px solid var(--border)' }}>
              {[
                { icon: <I.bolt size={15} />, label: 'RESPUESTA', value: '< 24 H', tone: 'orange' },
                { icon: <I.pin size={15} />, label: 'BASE', value: 'BARCELONA · REMOTO', tone: 'cyan' },
                { icon: <I.verified size={15} />, label: 'ESTADO', value: 'EN LÍNEA', tone: 'orange' },
              ].map((m) => (
                <span key={m.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: m.tone === 'cyan' ? 'var(--cyan-accent)' : 'var(--orange-primary)', display: 'inline-flex' }}>{m.icon}</span>
                  <Mono color="var(--text-faint)" size={11}>{m.label}</Mono>
                  <Mono color={m.tone === 'cyan' ? 'var(--cyan-accent)' : 'var(--orange-primary)'} size={12}>{m.value}</Mono>
                </span>
              ))}
            </div>
          </div>
        </Card>
      </DocSection>
    );
  }

  window.DSComposition = { CompositionSection };
})();
