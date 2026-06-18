/* @ds-bundle: {"format":3,"namespace":"ArcadeDesignSystem_ac4478","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Progress","sourcePath":"components/data/Progress.jsx"},{"name":"StatRow","sourcePath":"components/data/StatRow.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"SectionHeader","sourcePath":"components/layout/SectionHeader.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"20ddb77f7bf8","components/core/Button.jsx":"0071cc26b9cd","components/core/Card.jsx":"e90fd56ec4e7","components/data/Progress.jsx":"79bb59a6bd38","components/data/StatRow.jsx":"63b26b249701","components/forms/Input.jsx":"dcf449d3862d","components/forms/Textarea.jsx":"935788709e57","components/layout/SectionHeader.jsx":"6528292a9c1d","ui_kits/portfolio/ContactSection.jsx":"aeec57384841","ui_kits/portfolio/ExperienceSection.jsx":"68a18034b45d","ui_kits/portfolio/HeroSection.jsx":"f6d1b527afec","ui_kits/portfolio/SkillsSection.jsx":"9894515ebf17","ui_kits/portfolio/copy.js":"d0e15b9b0a03","ui_kits/portfolio/icons.jsx":"81b1b4c20b81"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ArcadeDesignSystem_ac4478 = window.ArcadeDesignSystem_ac4478 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — Arcade DS
 * Small pill label. Filled (orange/cyan/inset) or outline.
 * Uppercase mono labels are the canonical use ("EN LÍNEA", "NIVEL 42").
 */
function Badge({
  variant = 'filled',
  tone = 'orange',
  glow = false,
  className = '',
  style = {},
  children,
  ...rest
}) {
  const accent = tone === 'cyan' ? 'var(--cyan-accent)' : 'var(--orange-primary)';
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--text-xs)',
    fontWeight: 'var(--weight-semibold)',
    letterSpacing: 'var(--tracking-wide)',
    textTransform: 'uppercase',
    lineHeight: 1,
    padding: '5px 10px',
    borderRadius: 'var(--radius-full)',
    border: '1px solid transparent',
    whiteSpace: 'nowrap'
  };
  const variants = {
    filled: {
      background: accent,
      color: 'var(--color-on-primary)',
      boxShadow: glow ? tone === 'cyan' ? 'var(--glow-cyan)' : 'var(--glow-orange)' : 'none'
    },
    // muted = inset chip with accent text (e.g. "NIVEL 3" tags)
    muted: {
      background: 'var(--surface-inset)',
      color: accent
    },
    outline: {
      background: 'transparent',
      color: accent,
      borderColor: accent,
      boxShadow: glow ? tone === 'cyan' ? 'var(--glow-cyan)' : 'var(--glow-orange)' : 'none'
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    className: className,
    style: {
      ...base,
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — Arcade DS
 * Orange-filled primary with neon glow, plus outline and ghost variants.
 * Tone switches the accent between orange (default) and cyan.
 */
function Button({
  variant = 'primary',
  tone = 'orange',
  size = 'md',
  glow = true,
  disabled = false,
  type = 'button',
  iconOnly = false,
  onClick,
  className = '',
  style = {},
  children,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);
  const accent = tone === 'cyan' ? 'var(--cyan-accent)' : 'var(--orange-primary)';
  const accentHover = tone === 'cyan' ? 'var(--cyan-accent)' : 'var(--orange-glow)';
  const accentActive = tone === 'cyan' ? 'var(--cyan-deep)' : 'var(--orange-deep)';
  const glowVar = tone === 'cyan' ? 'var(--glow-cyan)' : 'var(--glow-orange)';
  const sizes = {
    sm: {
      height: 36,
      padding: '0 12px',
      fontSize: 'var(--text-sm)'
    },
    md: {
      height: 40,
      padding: '0 16px',
      fontSize: 'var(--text-sm)'
    },
    lg: {
      height: 44,
      padding: '0 32px',
      fontSize: 'var(--text-base)'
    },
    icon: {
      height: 40,
      width: 40,
      padding: 0,
      fontSize: 'var(--text-base)'
    }
  };
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    whiteSpace: 'nowrap',
    fontFamily: 'var(--font-sans)',
    fontWeight: 'var(--weight-semibold)',
    borderRadius: 'var(--radius-md)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'background var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out), color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
    transform: active && !disabled ? 'translateY(1px)' : 'none',
    border: '1px solid transparent',
    ...sizes[iconOnly ? 'icon' : size]
  };
  const variants = {
    primary: {
      background: active ? accentActive : hover ? accentHover : accent,
      color: 'var(--color-on-primary)',
      boxShadow: glow && !disabled ? glowVar : 'none'
    },
    outline: {
      background: 'transparent',
      color: hover ? accent : 'var(--text-body)',
      borderColor: hover ? accent : 'var(--border)'
    },
    ghost: {
      background: hover ? 'var(--surface-inset)' : 'transparent',
      color: hover ? accent : 'var(--text-body)'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    className: className,
    style: {
      ...base,
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — Arcade DS
 * The dark bento panel. #121212 surface, hairline border that lights
 * up (orange/cyan) on hover. Optional top XP bar and accent border.
 */
function Card({
  tone = 'orange',
  interactive = true,
  accentBorder = false,
  xp = null,
  // 0–100 → renders a gradient XP bar across the top
  padding = 24,
  className = '',
  style = {},
  children,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const accent = tone === 'cyan' ? 'var(--cyan-accent)' : 'var(--orange-primary)';
  const base = {
    position: 'relative',
    background: 'var(--surface-card)',
    border: '1px solid',
    borderColor: accentBorder ? accent : interactive && hover ? accent : 'var(--border)',
    borderRadius: 'var(--radius-lg)',
    color: 'var(--text-body)',
    padding,
    overflow: 'hidden',
    transition: 'border-color var(--dur-base) var(--ease-out)'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: className,
    onMouseEnter: () => interactive && setHover(true),
    onMouseLeave: () => interactive && setHover(false),
    style: {
      ...base,
      ...style
    }
  }, rest), xp != null && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      height: 4,
      width: '100%',
      background: 'var(--surface-inset)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      width: `${Math.max(0, Math.min(100, xp))}%`,
      background: tone === 'cyan' ? 'linear-gradient(90deg, var(--cyan-accent), #5fe9ff)' : 'linear-gradient(90deg, var(--orange-primary), var(--orange-glow))',
      boxShadow: tone === 'cyan' ? 'var(--glow-cyan)' : 'var(--glow-orange)',
      transition: 'width var(--dur-slow) var(--ease-out)'
    }
  })), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/data/Progress.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Progress — Arcade DS
 * Thin rounded meter. Orange or cyan fill animates to `value`%.
 * Used for skill levels and XP gains.
 */
function Progress({
  value = 0,
  tone = 'orange',
  height = 6,
  glow = false,
  className = '',
  style = {},
  ...rest
}) {
  const fill = tone === 'cyan' ? 'var(--cyan-accent)' : 'var(--orange-primary)';
  return /*#__PURE__*/React.createElement("div", _extends({
    className: className,
    role: "progressbar",
    "aria-valuenow": value,
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    style: {
      position: 'relative',
      height,
      width: '100%',
      background: 'var(--surface-inset)',
      borderRadius: 'var(--radius-full)',
      overflow: 'hidden',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      width: `${Math.max(0, Math.min(100, value))}%`,
      background: fill,
      borderRadius: 'var(--radius-full)',
      boxShadow: glow ? tone === 'cyan' ? 'var(--glow-cyan-sm)' : 'var(--glow-orange-sm)' : 'none',
      transition: 'width var(--dur-slow) var(--ease-out)'
    }
  }));
}
Object.assign(__ds_scope, { Progress });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Progress.jsx", error: String((e && e.message) || e) }); }

// components/data/StatRow.jsx
try { (() => {
/**
 * StatRow — Arcade DS
 * A label/value line: muted label on the left, mono value on the right.
 * The HUD stat pattern ("Ubicación  Barcelona", "Commits  3.2K").
 */
function StatRow({
  label,
  value,
  icon = null,
  tone = 'orange',
  divider = false,
  className = '',
  style = {}
}) {
  const accent = tone === 'cyan' ? 'var(--cyan-accent)' : 'var(--orange-primary)';
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      fontSize: 'var(--text-sm)',
      paddingTop: divider ? 12 : 0,
      borderTop: divider ? '1px solid var(--border)' : 'none',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      color: 'var(--text-body)'
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-faint)',
      display: 'inline-flex'
    }
  }, icon), label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 'var(--weight-semibold)',
      color: tone ? accent : 'var(--text-strong)'
    }
  }, value));
}
Object.assign(__ds_scope, { StatRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StatRow.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — Arcade DS
 * Dark inset field; border lights to the accent on focus.
 * Pair with a uppercase-mono <label> ("NOMBRE", "EMAIL").
 */
function Input({
  tone = 'orange',
  type = 'text',
  invalid = false,
  className = '',
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const accent = tone === 'cyan' ? 'var(--cyan-accent)' : 'var(--orange-primary)';
  const borderColor = invalid ? 'var(--error)' : focus ? accent : 'var(--border)';
  return /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    className: className,
    style: {
      height: 40,
      width: '100%',
      boxSizing: 'border-box',
      background: 'var(--surface-inset)',
      border: `1px solid ${borderColor}`,
      borderRadius: 'var(--radius-md)',
      padding: '0 12px',
      color: 'var(--text-strong)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sm)',
      outline: 'none',
      transition: 'border-color var(--dur-base) var(--ease-out)',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Textarea — Arcade DS
 * Multi-line sibling of Input. Same inset + focus-accent treatment.
 */
function Textarea({
  tone = 'orange',
  rows = 5,
  invalid = false,
  className = '',
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const accent = tone === 'cyan' ? 'var(--cyan-accent)' : 'var(--orange-primary)';
  const borderColor = invalid ? 'var(--error)' : focus ? accent : 'var(--border)';
  return /*#__PURE__*/React.createElement("textarea", _extends({
    rows: rows,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    className: className,
    style: {
      width: '100%',
      boxSizing: 'border-box',
      minHeight: 80,
      background: 'var(--surface-inset)',
      border: `1px solid ${borderColor}`,
      borderRadius: 'var(--radius-md)',
      padding: '10px 12px',
      color: 'var(--text-strong)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--leading-normal)',
      outline: 'none',
      resize: 'none',
      transition: 'border-color var(--dur-base) var(--ease-out)',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/layout/SectionHeader.jsx
try { (() => {
/**
 * SectionHeader — Arcade DS
 * Accent icon + UPPERCASE_MONO title, with an optional trailing slot
 * (usually a count Badge). The section label pattern across the app:
 * "REGISTRO_EXPERIENCIA", "ÁRBOL_HABILIDADES".
 */
function SectionHeader({
  title,
  icon = null,
  tone = 'orange',
  trailing = null,
  size = 'lg',
  className = '',
  style = {}
}) {
  const accent = tone === 'cyan' ? 'var(--cyan-accent)' : 'var(--orange-primary)';
  const fontSize = size === 'sm' ? 'var(--text-xl)' : 'var(--text-2xl)';
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 16,
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: accent,
      display: 'inline-flex',
      flexShrink: 0
    }
  }, icon), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-bold)',
      fontSize,
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase',
      color: 'var(--text-strong)'
    }
  }, title), trailing && /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto'
    }
  }, trailing));
}
Object.assign(__ds_scope, { SectionHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/SectionHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/ContactSection.jsx
try { (() => {
// Arcade DS — Portfolio Contact ("MISIÓN DISPONIBLE" / "MISSION AVAILABLE") with inline success state
(function () {
  const {
    Card,
    Badge,
    Button,
    Input,
    Textarea
  } = window.ArcadeDesignSystem_ac4478;
  const I = window.PortfolioIcons;
  function ContactSection({
    lang = 'es'
  }) {
    const c = window.PortfolioCopy[lang].contact;
    const [form, setForm] = React.useState({
      name: '',
      email: '',
      message: ''
    });
    const [errors, setErrors] = React.useState({});
    const [sent, setSent] = React.useState(false);
    const set = k => e => {
      setForm(f => ({
        ...f,
        [k]: e.target.value
      }));
      setErrors(er => ({
        ...er,
        [k]: false
      }));
    };
    const submit = e => {
      e.preventDefault();
      const er = {};
      if (!form.name.trim()) er.name = true;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = true;
      if (!form.message.trim()) er.message = true;
      setErrors(er);
      if (Object.keys(er).length === 0) setSent(true);
    };
    if (sent) {
      return /*#__PURE__*/React.createElement(Card, {
        id: "contact",
        accentBorder: true,
        tone: "orange",
        padding: 48,
        interactive: false,
        style: {
          textAlign: 'center'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 22
        }
      }, /*#__PURE__*/React.createElement("div", {
        className: "glow-orange",
        style: {
          width: 80,
          height: 80,
          borderRadius: 9999,
          background: 'rgba(255,107,53,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--orange-primary)'
        }
      }, /*#__PURE__*/React.createElement(I.check, {
        size: 40
      })), /*#__PURE__*/React.createElement("h2", {
        style: {
          margin: 0,
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 40
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          color: 'var(--orange-primary)',
          textShadow: 'var(--text-glow-orange)'
        }
      }, c.successTitle[0]), /*#__PURE__*/React.createElement("span", {
        style: {
          color: 'var(--white)'
        }
      }, c.successTitle[1])), /*#__PURE__*/React.createElement("p", {
        style: {
          margin: 0,
          fontSize: 18,
          color: 'var(--text-body)'
        }
      }, c.successMsg), /*#__PURE__*/React.createElement("p", {
        style: {
          margin: 0,
          color: 'var(--text-muted)'
        }
      }, c.successSub), /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        tone: "orange",
        onClick: () => {
          setForm({
            name: '',
            email: '',
            message: ''
          });
          setSent(false);
        }
      }, /*#__PURE__*/React.createElement(I.arrowLeft, {
        size: 18
      }), " ", c.back)));
    }
    const label = {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--text-body)',
      marginBottom: 6,
      display: 'block'
    };
    const err = {
      fontSize: 11,
      color: 'var(--error)',
      marginTop: 4,
      display: 'block'
    };
    return /*#__PURE__*/React.createElement(Card, {
      id: "contact",
      accentBorder: true,
      tone: "orange",
      padding: 48,
      interactive: false
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: 'center',
        marginBottom: 28
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'center',
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      variant: "filled",
      tone: "orange",
      glow: true
    }, /*#__PURE__*/React.createElement(I.verified, {
      size: 14
    }), " ", c.available)), /*#__PURE__*/React.createElement("h2", {
      style: {
        margin: '0 auto',
        maxWidth: 680,
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: 40,
        lineHeight: 1.1,
        color: 'var(--white)'
      }
    }, c.headline[0], /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--orange-primary)',
        textShadow: 'var(--text-glow-orange)'
      }
    }, c.headline[1]), c.headline[2]), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '14px auto 0',
        maxWidth: 540,
        fontSize: 16,
        color: 'var(--text-body)',
        lineHeight: 1.6
      }
    }, c.sub)), /*#__PURE__*/React.createElement("form", {
      onSubmit: submit,
      style: {
        maxWidth: 640,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      style: label
    }, c.name), /*#__PURE__*/React.createElement(Input, {
      placeholder: c.namePh,
      value: form.name,
      onChange: set('name'),
      invalid: errors.name
    }), errors.name && /*#__PURE__*/React.createElement("span", {
      style: err
    }, c.required)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      style: label
    }, c.email), /*#__PURE__*/React.createElement(Input, {
      type: "email",
      placeholder: c.emailPh,
      value: form.email,
      onChange: set('email'),
      invalid: errors.email
    }), errors.email && /*#__PURE__*/React.createElement("span", {
      style: err
    }, c.invalidEmail))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      style: label
    }, c.message), /*#__PURE__*/React.createElement(Textarea, {
      rows: 5,
      placeholder: c.messagePh,
      value: form.message,
      onChange: set('message'),
      invalid: errors.message
    }), errors.message && /*#__PURE__*/React.createElement("span", {
      style: err
    }, c.required)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 12,
        justifyContent: 'center',
        paddingTop: 4
      }
    }, /*#__PURE__*/React.createElement(Button, {
      type: "submit",
      variant: "primary",
      tone: "orange",
      size: "lg"
    }, /*#__PURE__*/React.createElement(I.mail, {
      size: 18
    }), " ", c.send), /*#__PURE__*/React.createElement(Button, {
      type: "button",
      variant: "outline",
      tone: "cyan",
      size: "lg"
    }, /*#__PURE__*/React.createElement(I.download, {
      size: 18
    }), " ", c.cv))));
  }
  window.ContactSection = ContactSection;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/ContactSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/ExperienceSection.jsx
try { (() => {
// Arcade DS — Portfolio Experience ("REGISTRO_EXPERIENCIA" / "EXPERIENCE_LOG")
(function () {
  const {
    Card,
    Badge,
    Progress,
    SectionHeader
  } = window.ArcadeDesignSystem_ac4478;
  const I = window.PortfolioIcons;
  function ExperienceSection({
    lang = 'es'
  }) {
    const c = window.PortfolioCopy[lang].experience;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement(SectionHeader, {
      icon: /*#__PURE__*/React.createElement(I.briefcase, {
        size: 24
      }),
      title: c.title,
      tone: "orange"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 16
      }
    }, c.items.map(exp => /*#__PURE__*/React.createElement(Card, {
      key: exp.company,
      tone: "orange",
      padding: 24
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 16,
        right: 16
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      variant: "muted",
      tone: "orange"
    }, exp.level)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--orange-primary)',
        display: 'inline-flex'
      }
    }, /*#__PURE__*/React.createElement(I.verified, {
      size: 16
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 12,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)'
      }
    }, exp.period)), /*#__PURE__*/React.createElement("h3", {
      style: {
        margin: '0 0 2px',
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: 24,
        color: 'var(--text-strong)'
      }
    }, exp.company), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '0 0 14px',
        color: 'var(--orange-primary)',
        fontWeight: 600
      }
    }, exp.role), /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        fontFamily: 'var(--font-mono)',
        fontSize: 12,
        letterSpacing: '0.06em',
        marginBottom: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--text-muted)'
      }
    }, c.xpGained), /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--orange-primary)',
        fontWeight: 700
      }
    }, exp.xp, "%")), /*#__PURE__*/React.createElement(Progress, {
      value: exp.xp,
      tone: "orange",
      height: 6,
      glow: true
    })), /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: 'none',
        margin: 0,
        padding: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }
    }, exp.achievements.map((a, i) => /*#__PURE__*/React.createElement("li", {
      key: i,
      style: {
        display: 'flex',
        gap: 8,
        fontSize: 14,
        color: 'var(--text-body)',
        lineHeight: 1.5
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--orange-primary)',
        flexShrink: 0
      }
    }, "\u25B9"), /*#__PURE__*/React.createElement("span", null, a))))))));
  }
  window.ExperienceSection = ExperienceSection;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/ExperienceSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/HeroSection.jsx
try { (() => {
// Arcade DS — Portfolio Hero (bento: main intro card + XP stat panel)
(function () {
  const {
    Card,
    Badge,
    Button,
    StatRow
  } = window.ArcadeDesignSystem_ac4478;
  const I = window.PortfolioIcons;
  function HeroSection({
    lang = 'es'
  }) {
    const c = window.PortfolioCopy[lang].hero;
    const [xp, setXp] = React.useState(0);
    React.useEffect(() => {
      const t = setTimeout(() => setXp(85), 400);
      return () => clearTimeout(t);
    }, []);
    const goContact = () => {
      const el = document.getElementById('contact');
      if (el) window.scrollTo({
        top: window.scrollY + el.getBoundingClientRect().top - 24,
        behavior: 'smooth'
      });
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: 16,
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement(Card, {
      tone: "orange",
      padding: 40,
      style: {
        gridColumn: 'span 8'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 16,
        right: 16,
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      variant: "filled",
      tone: "orange",
      glow: true
    }, c.online), /*#__PURE__*/React.createElement(Badge, {
      variant: "outline",
      tone: "cyan",
      glow: true
    }, c.level)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 22
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontFamily: 'var(--font-mono)',
        fontSize: 14,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)',
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "arcade-pulse",
      style: {
        width: 8,
        height: 8,
        borderRadius: 9999,
        background: 'var(--orange-primary)'
      }
    }), c.roleTag), /*#__PURE__*/React.createElement("h1", {
      style: {
        margin: 0,
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: 64,
        lineHeight: 1.05,
        letterSpacing: '-0.02em'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--orange-primary)',
        textShadow: 'var(--text-glow-orange)'
      }
    }, "SERGI"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--white)'
      }
    }, "LOZANO")), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '12px 0 0',
        fontFamily: 'var(--font-mono)',
        fontSize: 14,
        color: 'var(--text-muted)'
      }
    }, c.tagline)), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontSize: 18,
        lineHeight: 1.6,
        color: 'var(--text-body)',
        maxWidth: 560
      }
    }, c.bio[0], /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--orange-primary)',
        fontWeight: 600
      }
    }, c.bio[1]), c.bio[2], /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--orange-primary)',
        fontWeight: 600
      }
    }, c.bio[3]), c.bio[4]), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      tone: "orange",
      onClick: goContact
    }, /*#__PURE__*/React.createElement(I.mail, {
      size: 16
    }), " ", c.contact), /*#__PURE__*/React.createElement(Button, {
      variant: "outline",
      tone: "orange"
    }, /*#__PURE__*/React.createElement(I.download, {
      size: 16
    }), " ", c.cv)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 12,
        paddingTop: 4
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      tone: "orange",
      iconOnly: true,
      "aria-label": "GitHub"
    }, /*#__PURE__*/React.createElement(I.github, {
      size: 20
    })), /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      tone: "cyan",
      iconOnly: true,
      "aria-label": "LinkedIn"
    }, /*#__PURE__*/React.createElement(I.linkedin, {
      size: 20
    }))))), /*#__PURE__*/React.createElement(Card, {
      tone: "orange",
      xp: xp,
      padding: 24,
      style: {
        gridColumn: 'span 4'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        fontFamily: 'var(--font-mono)',
        fontSize: 13,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        color: 'var(--text-body)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--orange-primary)',
        display: 'inline-flex'
      }
    }, /*#__PURE__*/React.createElement(I.bolt, {
      size: 18
    })), " ", c.xp), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-display)',
        fontSize: 24,
        fontWeight: 700,
        color: 'var(--orange-primary)'
      }
    }, xp, "%")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-display)',
        fontSize: 48,
        fontWeight: 700,
        color: 'var(--orange-primary)',
        textShadow: 'var(--text-glow-orange)',
        lineHeight: 1
      }
    }, "42"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: 'var(--text-muted)',
        marginTop: 4
      }
    }, c.currentLevel)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        paddingTop: 16,
        borderTop: '1px solid var(--border)'
      }
    }, /*#__PURE__*/React.createElement(StatRow, {
      label: c.age,
      value: "24",
      tone: null
    }), /*#__PURE__*/React.createElement(StatRow, {
      label: c.location,
      value: "Barcelona",
      tone: null
    }), /*#__PURE__*/React.createElement(StatRow, {
      label: c.phone,
      value: "+34 684 032 936",
      tone: null
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        paddingTop: 16,
        borderTop: '1px solid var(--border)'
      }
    }, /*#__PURE__*/React.createElement(StatRow, {
      label: c.projects,
      value: "27",
      icon: /*#__PURE__*/React.createElement(I.verified, {
        size: 16
      })
    }), /*#__PURE__*/React.createElement(StatRow, {
      label: c.commits,
      value: "3.2K",
      tone: "cyan",
      icon: /*#__PURE__*/React.createElement(I.code, {
        size: 16
      })
    }), /*#__PURE__*/React.createElement(StatRow, {
      label: c.years,
      value: "3+",
      icon: /*#__PURE__*/React.createElement(I.briefcase, {
        size: 16
      })
    }), /*#__PURE__*/React.createElement(StatRow, {
      label: c.coffee,
      value: "\u221E",
      icon: /*#__PURE__*/React.createElement(I.bolt, {
        size: 16
      })
    })))));
  }
  window.HeroSection = HeroSection;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/HeroSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/SkillsSection.jsx
try { (() => {
// Arcade DS — Portfolio Skills ("ÁRBOL_HABILIDADES" / "SKILL_TREE")
(function () {
  const {
    Card,
    Badge,
    Progress,
    SectionHeader
  } = window.ArcadeDesignSystem_ac4478;
  const I = window.PortfolioIcons;
  function SkillsSection({
    lang = 'es'
  }) {
    const c = window.PortfolioCopy[lang].skills;
    const skills = window.PortfolioSkills;
    return /*#__PURE__*/React.createElement(Card, {
      tone: "cyan",
      padding: 32,
      style: {
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement(SectionHeader, {
      icon: /*#__PURE__*/React.createElement(I.code, {
        size: 24
      }),
      title: c.title,
      tone: "cyan",
      trailing: /*#__PURE__*/React.createElement(Badge, {
        variant: "filled",
        tone: "cyan"
      }, skills.length, " ", c.unlocked)
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 24
      }
    }, skills.map(s => /*#__PURE__*/React.createElement("div", {
      key: s.name,
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 20
      }
    }, s.icon), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600,
        color: 'var(--text-strong)'
      }
    }, s.name), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        color: 'var(--text-faint)'
      }
    }, "\u2022 ", c.cat[s.cat])), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 14,
        fontWeight: 700,
        color: 'var(--cyan-accent)'
      }
    }, s.level, "%")), /*#__PURE__*/React.createElement(Progress, {
      value: s.level,
      tone: "cyan",
      height: 8
    })))));
  }
  window.SkillsSection = SkillsSection;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/SkillsSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/copy.js
try { (() => {
// Arcade DS — Portfolio i18n copy dictionary (ES default + EN variant).
// Each section component reads window.PortfolioCopy[lang][section].
// Gaming-term mapping is documented in the root readme.md (English Variant).
window.PortfolioCopy = {
  es: {
    hero: {
      online: 'EN LÍNEA',
      level: 'NIVEL 42',
      roleTag: '// DESARROLLADOR_FRONTEND',
      tagline: 'Creando experiencias digitales',
      bio: ['+3 años construyendo aplicaciones web de alto rendimiento con React, Next.js y tecnologías frontend modernas. Especializado en interfaces fluidas que los usuarios aman. Previamente en ', 'Wattwin', ' y ', 'Prestige', '.'],
      contact: 'Contáctame',
      cv: 'Descargar CV',
      xp: 'Experiencia',
      currentLevel: 'Nivel Actual',
      age: 'Edad',
      location: 'Ubicación',
      phone: 'Teléfono',
      projects: 'Proyectos Completados',
      commits: 'Commits',
      years: 'Años de Experiencia',
      coffee: 'Café Consumido'
    },
    experience: {
      title: 'REGISTRO_EXPERIENCIA',
      xpGained: 'XP GANADA',
      items: [{
        company: 'Prestige',
        role: 'Desarrollador Frontend',
        period: '2025 - Presente',
        level: 'NIVEL 3',
        xp: 95,
        achievements: ['Desarrollé interfaces para el sector hotelero usando un framework interno similar a Angular', 'Implementé integraciones con AWS Cognito para login y gestión de usuarios', 'Colaboré con backend para la conexión con PMS y bases de datos', 'Construí listados dinámicos y paneles internos de gestión diaria']
      }, {
        company: 'Wattwin',
        role: 'Desarrollador Frontend',
        period: '2022 - 2025',
        level: 'NIVEL 2',
        xp: 78,
        achievements: ['Desarrollé y documenté componentes web reutilizables en Angular con Storybook', 'Adapté componentes de Angular Material al diseño propio de la empresa', 'Participé en la estandarización del sistema de componentes internos', 'Colaboré con diseño para mantener coherencia visual en la UI']
      }]
    },
    skills: {
      title: 'ÁRBOL_HABILIDADES',
      unlocked: 'DESBLOQUEADAS',
      cat: {
        Framework: 'Framework',
        Language: 'Lenguaje',
        Styling: 'Estilos',
        Core: 'Core',
        Docs: 'Documentación',
        Animation: 'Animación'
      }
    },
    contact: {
      available: 'MISIÓN DISPONIBLE',
      headline: ['¿LISTO PARA ', 'SUBIR DE NIVEL', ' TU PROYECTO?'],
      sub: 'Colaboremos y construyamos algo increíble juntos. Siempre abierto a nuevos desafíos y oportunidades.',
      name: 'Nombre',
      email: 'Email',
      message: 'Mensaje',
      namePh: 'Ingresa tu nombre',
      emailPh: 'tu@email.com',
      messagePh: 'Cuéntame sobre tu proyecto...',
      send: 'Enviar Mensaje',
      cv: 'Descargar CV',
      required: 'Este campo es requerido',
      invalidEmail: 'Ingresa un email válido',
      successTitle: ['¡MISIÓN', ' COMPLETADA!'],
      successMsg: 'Tu mensaje ha sido enviado con éxito.',
      successSub: 'Te responderé lo antes posible. ¡Gracias por contactarme! 🚀',
      back: 'Volver al inicio'
    },
    footer: 'CREADO CON'
  },
  en: {
    hero: {
      online: 'ONLINE',
      level: 'LEVEL 42',
      roleTag: '// FRONTEND_DEVELOPER',
      tagline: 'Crafting digital experiences',
      bio: ['+3 years building high-performance web apps with React, Next.js and modern frontend tech. Focused on fluid interfaces that users love. Previously at ', 'Wattwin', ' and ', 'Prestige', '.'],
      contact: 'Get in touch',
      cv: 'Download CV',
      xp: 'Experience',
      currentLevel: 'Current Level',
      age: 'Age',
      location: 'Location',
      phone: 'Phone',
      projects: 'Projects Completed',
      commits: 'Commits',
      years: 'Years of Experience',
      coffee: 'Coffee Consumed'
    },
    experience: {
      title: 'EXPERIENCE_LOG',
      xpGained: 'XP GAINED',
      items: [{
        company: 'Prestige',
        role: 'Frontend Developer',
        period: '2025 - Present',
        level: 'LEVEL 3',
        xp: 95,
        achievements: ['Built interfaces for the hospitality sector using an internal Angular-like framework', 'Integrated AWS Cognito for login and user management', 'Worked with the backend team to connect PMS systems and databases', 'Built dynamic listings and internal day-to-day management panels']
      }, {
        company: 'Wattwin',
        role: 'Frontend Developer',
        period: '2022 - 2025',
        level: 'LEVEL 2',
        xp: 78,
        achievements: ['Built and documented reusable Angular web components with Storybook', 'Adapted Angular Material components to the company’s own design language', 'Helped standardize the internal component system', 'Worked with design to keep visual consistency across the UI']
      }]
    },
    skills: {
      title: 'SKILL_TREE',
      unlocked: 'UNLOCKED',
      cat: {
        Framework: 'Framework',
        Language: 'Language',
        Styling: 'Styling',
        Core: 'Core',
        Docs: 'Documentation',
        Animation: 'Animation'
      }
    },
    contact: {
      available: 'MISSION AVAILABLE',
      headline: ['READY TO ', 'LEVEL UP', ' YOUR PROJECT?'],
      sub: 'Let’s collaborate and build something amazing together. Always open to new challenges and opportunities.',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      namePh: 'Enter your name',
      emailPh: 'you@email.com',
      messagePh: 'Tell me about your project...',
      send: 'Send Message',
      cv: 'Download CV',
      required: 'This field is required',
      invalidEmail: 'Enter a valid email',
      successTitle: ['MISSION', ' COMPLETE!'],
      successMsg: 'Your message has been sent successfully.',
      successSub: 'I’ll get back to you as soon as possible. Thanks for reaching out! 🚀',
      back: 'Back to start'
    },
    footer: 'BUILT WITH'
  }
};

// Skills are category-keyed so labels translate; values/levels are language-neutral.
window.PortfolioSkills = [{
  name: 'React/Next.js',
  level: 80,
  cat: 'Framework',
  icon: '⚛️'
}, {
  name: 'TypeScript',
  level: 90,
  cat: 'Language',
  icon: '📘'
}, {
  name: 'Tailwind CSS',
  level: 92,
  cat: 'Styling',
  icon: '🎨'
}, {
  name: 'JavaScript',
  level: 93,
  cat: 'Language',
  icon: '⚡'
}, {
  name: 'HTML/CSS',
  level: 100,
  cat: 'Core',
  icon: '🌐'
}, {
  name: 'Angular',
  level: 92,
  cat: 'Framework',
  icon: '🅰️'
}, {
  name: 'Storybook',
  level: 78,
  cat: 'Docs',
  icon: '📖'
}, {
  name: 'Framer Motion',
  level: 88,
  cat: 'Animation',
  icon: '✨'
}];
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/copy.js", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/icons.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Arcade DS — Portfolio UI kit icon set.
// Heroicons-style 24px stroke icons (stroke-width 2) matching the source product,
// plus GitHub / LinkedIn brand glyphs (filled).
const Icon = ({
  d,
  size = 20,
  stroke = 2,
  fill = 'none',
  viewBox = '0 0 24 24',
  style
}) => /*#__PURE__*/React.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: viewBox,
  fill: fill,
  stroke: fill === 'none' ? 'currentColor' : 'none',
  strokeWidth: stroke,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  style: style
}, Array.isArray(d) ? d.map((p, i) => /*#__PURE__*/React.createElement("path", {
  key: i,
  d: p
})) : /*#__PURE__*/React.createElement("path", {
  d: d
}));
const Icons = {
  mail: p => /*#__PURE__*/React.createElement(Icon, _extends({}, p, {
    d: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
  })),
  download: p => /*#__PURE__*/React.createElement(Icon, _extends({}, p, {
    d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
  })),
  bolt: p => /*#__PURE__*/React.createElement(Icon, _extends({}, p, {
    d: "M13 10V3L4 14h7v7l9-11h-7z"
  })),
  briefcase: p => /*#__PURE__*/React.createElement(Icon, _extends({}, p, {
    d: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
  })),
  verified: p => /*#__PURE__*/React.createElement(Icon, _extends({}, p, {
    d: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
  })),
  code: p => /*#__PURE__*/React.createElement(Icon, _extends({}, p, {
    d: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
  })),
  check: p => /*#__PURE__*/React.createElement(Icon, _extends({}, p, {
    d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
  })),
  arrowLeft: p => /*#__PURE__*/React.createElement(Icon, _extends({}, p, {
    d: "M10 19l-7-7m0 0l7-7m-7 7h18"
  })),
  phone: p => /*#__PURE__*/React.createElement(Icon, _extends({}, p, {
    d: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
  })),
  pin: p => /*#__PURE__*/React.createElement(Icon, _extends({}, p, {
    d: ["M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z", "M15 11a3 3 0 11-6 0 3 3 0 016 0z"]
  })),
  github: p => /*#__PURE__*/React.createElement(Icon, _extends({}, p, {
    fill: "currentColor",
    stroke: "none",
    d: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
  })),
  linkedin: p => /*#__PURE__*/React.createElement(Icon, _extends({}, p, {
    fill: "currentColor",
    stroke: "none",
    d: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
  })),
  externalLink: p => /*#__PURE__*/React.createElement(Icon, _extends({}, p, {
    d: "M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
  }))
};
window.PortfolioIcons = Icons;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/icons.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Progress = __ds_scope.Progress;

__ds_ns.StatRow = __ds_scope.StatRow;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.SectionHeader = __ds_scope.SectionHeader;

})();
