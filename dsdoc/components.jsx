// dsdoc/components.jsx — Buttons, Forms, Cards, Data, Interactive States.
(function () {
  const I = window.PortfolioIcons;
  const { DocSection, Mono, SubLabel, Grid, Tile } = window.DSHelpers;

  // ============ BUTTONS ============
  function ButtonsSection() {
    const { Button, Badge } = window.ArcadeDesignSystem_ac4478;
    return (
      <DocSection id="botones" tone="orange"
        icon={<I.bolt size={24} />} title="BOTONES"
        trailing={<Badge variant="muted" tone="orange">3 VARIANTES</Badge>}
        lead={<><b style={{ color: 'var(--text-strong)' }}>Primary</b> relleno con glow neón, <b style={{ color: 'var(--text-strong)' }}>outline</b> con borde que se enciende al hover, y <b style={{ color: 'var(--text-strong)' }}>ghost</b> con relleno inset. El tono alterna entre naranja y cian. Al pulsar, el botón baja 1px.</>}>
        <Grid min={260}>
          <Tile label="PRIMARY · ORANGE / CYAN">
            <Button variant="primary" tone="orange"><I.mail size={16} /> Contáctame</Button>
            <Button variant="primary" tone="cyan"><I.download size={16} /> Descargar</Button>
          </Tile>
          <Tile label="OUTLINE">
            <Button variant="outline" tone="orange">Ver proyecto</Button>
            <Button variant="outline" tone="cyan">Ver más</Button>
          </Tile>
          <Tile label="GHOST">
            <Button variant="ghost" tone="orange"><I.code size={16} /> Código</Button>
            <Button variant="ghost" tone="cyan">Detalles</Button>
          </Tile>
          <Tile label="TAMAÑOS · SM / MD / LG">
            <Button variant="primary" tone="orange" size="sm">Small</Button>
            <Button variant="primary" tone="orange" size="md">Medium</Button>
            <Button variant="primary" tone="orange" size="lg">Large</Button>
          </Tile>
          <Tile label="ICON-ONLY · GHOST">
            <Button variant="ghost" tone="orange" iconOnly aria-label="GitHub"><I.github size={20} /></Button>
            <Button variant="ghost" tone="cyan" iconOnly aria-label="LinkedIn"><I.linkedin size={20} /></Button>
            <Button variant="outline" tone="orange" iconOnly aria-label="Mail"><I.mail size={18} /></Button>
          </Tile>
          <Tile label="DISABLED">
            <Button variant="primary" tone="orange" disabled>No disponible</Button>
            <Button variant="outline" tone="cyan" disabled>Bloqueado</Button>
          </Tile>
        </Grid>
      </DocSection>
    );
  }

  // ============ FORMS ============
  function FormsSection() {
    const { Card, Badge, Button, Input, Textarea } = window.ArcadeDesignSystem_ac4478;
    const [name, setName] = React.useState('Sergi Lozano');
    const [email, setEmail] = React.useState('');
    const [msg, setMsg] = React.useState('');
    const label = { fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.08em',
      textTransform: 'uppercase', color: 'var(--text-body)', marginBottom: 6, display: 'block' };
    const err = { fontSize: 11, color: 'var(--error)', marginTop: 4, display: 'block' };

    return (
      <DocSection id="formularios" tone="cyan"
        icon={<I.mail size={24} />} title="FORMULARIOS"
        trailing={<Badge variant="muted" tone="cyan">INPUT · TEXTAREA</Badge>}
        lead={<>Campos con relleno inset oscuro y borde hairline que se ilumina al accent en <b style={{ color: 'var(--text-strong)' }}>focus</b> (rojo en error). Las etiquetas van arriba, en mono mayúsculas.</>}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
          <Card tone="cyan" padding={28} interactive={false}>
            <SubLabel tone="cyan">ESTADOS DEL CAMPO</SubLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div>
                <label style={label}>Nombre</label>
                <Input tone="orange" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ingresa tu nombre" />
                <Mono color="var(--text-faint)" size={11} style={{ display: 'block', marginTop: 4, textTransform: 'none' }}>relleno · tone orange</Mono>
              </div>
              <div>
                <label style={label}>Email <span style={{ color: 'var(--cyan-accent)' }}>(focus cian)</span></label>
                <Input tone="cyan" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu@email.com" />
              </div>
              <div>
                <label style={label}>Teléfono <span style={{ color: 'var(--error)' }}>(error)</span></label>
                <Input tone="orange" invalid placeholder="+34 600 000 000" />
                <span style={err}>Este campo es requerido</span>
              </div>
            </div>
          </Card>

          <Card tone="orange" padding={28} interactive={false}>
            <SubLabel tone="orange">MENSAJE · TEXTAREA</SubLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div>
                <label style={label}>Mensaje</label>
                <Textarea tone="orange" rows={5} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Cuéntame sobre tu proyecto..." />
              </div>
              <div>
                <label style={label}>Mensaje <span style={{ color: 'var(--error)' }}>(error)</span></label>
                <Textarea tone="cyan" rows={3} invalid placeholder="Campo obligatorio" />
                <span style={err}>Este campo es requerido</span>
              </div>
              <div style={{ display: 'flex', gap: 12, paddingTop: 2 }}>
                <Button variant="primary" tone="orange"><I.mail size={16} /> Enviar</Button>
                <Button variant="outline" tone="cyan"><I.download size={16} /> CV</Button>
              </div>
            </div>
          </Card>
        </div>
      </DocSection>
    );
  }

  // ============ CARDS ============
  function CardsSection() {
    const { Card, Badge, Button } = window.ArcadeDesignSystem_ac4478;
    return (
      <DocSection id="tarjetas" tone="orange"
        icon={<I.briefcase size={24} />} title="TARJETAS"
        trailing={<Badge variant="muted" tone="orange">PANEL BENTO</Badge>}
        lead={<>El panel bento: superficie <code>#121212</code>, borde hairline de 1px que se <b style={{ color: 'var(--orange-primary)' }}>enciende</b> al hover. Opcionalmente fija una barra de XP arriba o un borde accent permanente.</>}>
        <Grid min={280}>
          <Card tone="orange" padding={24}>
            <Mono color="var(--text-muted)" size={11}>DEFAULT · HOVER ORANGE</Mono>
            <h3 style={{ margin: '10px 0 6px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: 'var(--text-strong)' }}>Tarjeta base</h3>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6 }}>Pasa el cursor: el borde hairline se ilumina en naranja durante 300ms.</p>
          </Card>

          <Card tone="cyan" padding={24}>
            <Mono color="var(--text-muted)" size={11}>HOVER CYAN</Mono>
            <h3 style={{ margin: '10px 0 6px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: 'var(--text-strong)' }}>Tono cian</h3>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6 }}>El mismo panel con el accent secundario para zonas de skills.</p>
          </Card>

          <Card tone="orange" xp={85} padding={24}>
            <Mono color="var(--text-muted)" size={11} style={{ display: 'block', marginTop: 6 }}>CON BARRA XP · 85%</Mono>
            <h3 style={{ margin: '10px 0 6px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: 'var(--text-strong)' }}>Panel XP</h3>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6 }}>Una barra de progreso con glow fijada al borde superior.</p>
          </Card>

          <Card tone="orange" accentBorder interactive={false} padding={24}>
            <Mono color="var(--orange-primary)" size={11} style={{ display: 'block' }}>ACCENT BORDER · CTA</Mono>
            <h3 style={{ margin: '10px 0 6px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: 'var(--text-strong)' }}>Tarjeta CTA</h3>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6 }}>Borde accent siempre activo, sin interacción de hover.</p>
          </Card>

          <Card tone="orange" padding={24} style={{ gridColumn: 'span 2' }}>
            <Mono color="var(--text-muted)" size={11}>SUPERFICIES ANIDADAS</Mono>
            <div style={{ display: 'flex', gap: 12, marginTop: 12, flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 120, background: 'var(--surface-raised)', border: '1px solid var(--border)', borderRadius: 8, padding: 16 }}>
                <Mono color="var(--text-faint)" size={11}>RAISED</Mono>
                <div style={{ marginTop: 8, fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--text-strong)' }}>#1a1a1a</div>
              </div>
              <div style={{ flex: 1, minWidth: 120, background: 'var(--surface-inset)', border: '1px solid var(--border)', borderRadius: 8, padding: 16 }}>
                <Mono color="var(--text-faint)" size={11}>INSET</Mono>
                <div style={{ marginTop: 8, fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--text-strong)' }}>#1f1f1f</div>
              </div>
            </div>
          </Card>
        </Grid>
      </DocSection>
    );
  }

  // ============ DATA (Badge, Progress, StatRow) ============
  function DataSection() {
    const { Card, Badge, Progress, StatRow } = window.ArcadeDesignSystem_ac4478;
    return (
      <DocSection id="datos" tone="cyan"
        icon={<I.code size={24} />} title="DATOS_Y_HUD"
        trailing={<Badge variant="muted" tone="cyan">BADGE · PROGRESS · STATROW</Badge>}
        lead={<>Los componentes que dan al sistema su sabor de HUD: pills de estado, medidores de XP y líneas de estadística estilo ficha de jugador.</>}>
        <Grid min={280}>
          <Tile label="BADGE · FILLED / OUTLINE / MUTED" center={false}>
            <Badge variant="filled" tone="orange" glow>EN LÍNEA</Badge>
            <Badge variant="filled" tone="cyan">DESBLOQUEADO</Badge>
            <Badge variant="outline" tone="cyan">NIVEL 42</Badge>
            <Badge variant="outline" tone="orange">MISIÓN</Badge>
            <Badge variant="muted" tone="orange">NIVEL 3</Badge>
            <Badge variant="muted" tone="cyan">+3 AÑOS</Badge>
          </Tile>

          <Tile label="PROGRESS · MEDIDORES" center={false} pad={28}>
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[{ l: 'React / Next.js', v: 80, t: 'cyan' }, { l: 'TypeScript', v: 90, t: 'cyan' }, { l: 'XP Misión', v: 95, t: 'orange', glow: true }].map((p) => (
                <div key={p.l}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <Mono color="var(--text-body)" size={12} style={{ textTransform: 'none' }}>{p.l}</Mono>
                    <Mono color={p.t === 'cyan' ? 'var(--cyan-accent)' : 'var(--orange-primary)'} size={12}>{p.v}%</Mono>
                  </div>
                  <Progress value={p.v} tone={p.t} height={p.glow ? 8 : 6} glow={p.glow} />
                </div>
              ))}
            </div>
          </Tile>

          <Card tone="orange" padding={24} style={{ gridColumn: 'span 2' }} interactive={false}>
            <SubLabel tone="orange">STATROW · FICHA DE JUGADOR</SubLabel>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0 32px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <StatRow label="Edad" value="24" tone={null} />
                <StatRow label="Ubicación" value="Barcelona" tone={null} divider />
                <StatRow label="Teléfono" value="+34 684 032 936" tone={null} divider />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <StatRow label="Proyectos" value="27" icon={<I.verified size={16} />} />
                <StatRow label="Commits" value="3.2K" tone="cyan" icon={<I.code size={16} />} divider />
                <StatRow label="Café" value="∞" icon={<I.bolt size={16} />} divider />
              </div>
            </div>
          </Card>
        </Grid>
      </DocSection>
    );
  }

  // ============ STATES ============
  function StateChip({ caption, children }) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
        {children}
        <Mono color="var(--text-muted)" size={11}>{caption}</Mono>
      </div>
    );
  }

  function StatesSection() {
    const { Button, Badge, Card, Input } = window.ArcadeDesignSystem_ac4478;
    return (
      <DocSection id="estados" tone="orange"
        icon={<I.verified size={24} />} title="ESTADOS_INTERACTIVOS"
        trailing={<Badge variant="muted" tone="orange">HOVER · FOCUS · ACTIVE</Badge>}
        lead={<>El easing es un suave <code>cubic-bezier(0.16,1,0.3,1)</code>; las transiciones de borde/hover duran ~300ms y los rellenos de XP animan ~1s. Los dots de estado <b style={{ color: 'var(--orange-primary)' }}>pulsan</b>. Pasa el cursor para verlos en vivo.</>}>
        <Grid min={240}>
          <Tile label="BOTÓN · DEFAULT → HOVER → ACTIVE" pad={28}>
            <StateChip caption="DEFAULT (reposo)"><Button variant="primary" tone="orange">Botón</Button></StateChip>
            <StateChip caption="HOVER (+glow)"><Button variant="outline" tone="orange">Pásame el cursor</Button></StateChip>
          </Tile>

          <Tile label="INPUT · FOCUS ILUMINA EL BORDE" pad={28} center={false}>
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Input tone="orange" placeholder="Haz clic para enfocar (naranja)" />
              <Input tone="cyan" placeholder="Focus cian" />
              <Input tone="orange" invalid placeholder="Estado de error (rojo)" />
            </div>
          </Tile>

          <Tile label="STATUS DOT · PULSO 2s" pad={28}>
            <StateChip caption="EN LÍNEA">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <span className="arcade-pulse" style={{ width: 10, height: 10, borderRadius: 9999, background: 'var(--orange-primary)', boxShadow: 'var(--glow-orange-sm)' }}></span>
                <Mono color="var(--orange-primary)">EN LÍNEA</Mono>
              </span>
            </StateChip>
            <StateChip caption="DISPONIBLE">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <span className="arcade-pulse" style={{ width: 10, height: 10, borderRadius: 9999, background: 'var(--cyan-accent)', boxShadow: 'var(--glow-cyan-sm)' }}></span>
                <Mono color="var(--cyan-accent)">DISPONIBLE</Mono>
              </span>
            </StateChip>
          </Tile>

          <Tile label="GLOW · BOX & TEXT SHADOW" pad={28}>
            <StateChip caption="--glow-orange">
              <span className="glow-orange" style={{ width: 48, height: 48, borderRadius: 10, background: 'var(--orange-primary)' }}></span>
            </StateChip>
            <StateChip caption="--glow-cyan">
              <span className="glow-cyan" style={{ width: 48, height: 48, borderRadius: 10, background: 'var(--cyan-accent)' }}></span>
            </StateChip>
            <StateChip caption="--text-glow">
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 40, color: 'var(--orange-primary)', textShadow: 'var(--text-glow-orange)', lineHeight: 1 }}>42</span>
            </StateChip>
          </Tile>

          <Tile label="CARD · BORDE AL HOVER">
            <Card tone="orange" padding={20} style={{ width: '100%' }}>
              <Mono color="var(--text-muted)" size={11}>HOVER ORANGE</Mono>
              <div style={{ marginTop: 8, color: 'var(--text-body)', fontSize: 14 }}>El borde se ilumina aquí.</div>
            </Card>
          </Tile>

          <Tile label="DISABLED · OPACIDAD 0.5" pad={28}>
            <Button variant="primary" tone="orange" disabled>Deshabilitado</Button>
            <Button variant="ghost" tone="cyan" disabled>Bloqueado</Button>
          </Tile>
        </Grid>
      </DocSection>
    );
  }

  window.DSComponents = { ButtonsSection, FormsSection, CardsSection, DataSection, StatesSection };
})();
