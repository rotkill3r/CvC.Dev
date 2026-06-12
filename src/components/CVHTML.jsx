import { locales } from '../data/locales'

const C = {
  dark: '#1a1a2e',
  accent: '#7c3aed',
  body: '#4a4a6a',
  muted: '#8a8aa8',
  border: '#e8e5e0',
}

function txt(obj, lang) {
  if (typeof obj === 'string') return obj
  return obj[lang] || obj.es
}

export default function CVHTML({ cvData, lang }) {
  const { personal, summary, experience, skills, education } = cvData
  const t = (o) => txt(o, lang)
  const endText = (exp) => typeof exp.endDate === 'string' ? exp.endDate : t(exp.endDate)

  const sec = (title) => (
    <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
      <div style={{ width: '3px', background: C.accent, borderRadius: '2px', flexShrink: 0 }} />
      <div style={{ fontSize: '10px', fontWeight: 700, color: C.accent, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
        {title}
      </div>
    </div>
  )

  return (
    <div id="cv-content" style={{
      position: 'fixed', left: '-9999px', top: 0,
      width: '595px', background: '#fff',
      padding: '48px 50px',
      fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      fontSize: '9.5px', color: C.body,
      lineHeight: 1.7, zIndex: -1,
    }}>
      <div style={{ marginBottom: '24px' }}>
        <div style={{
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontSize: '26px', color: C.dark,
          marginBottom: '6px', fontWeight: 400, lineHeight: 1.1,
        }}>
          {personal.name}
        </div>
        <div style={{
          fontSize: '11px', fontWeight: 600, color: C.accent,
          letterSpacing: '0.06em', textTransform: 'uppercase',
          marginBottom: '12px', lineHeight: 1.3,
        }}>
          {t(personal.role)}
        </div>
        <div style={{
          display: 'flex', gap: '18px', flexWrap: 'wrap',
          fontSize: '9px', color: C.muted, lineHeight: 1.4,
        }}>
          <span>✉ {personal.email}</span>
          <span>📞 {personal.phone}</span>
          <span>🔗 {personal.linkedin.replace('https://', '')}</span>
          <span>📍 {t(personal.location)}</span>
        </div>
      </div>

      <div style={{ height: '1px', background: C.border, marginBottom: '22px' }} />

      <div style={{ marginBottom: '20px' }}>
        {sec('Perfil Profesional')}
        <p style={{
          fontSize: '9.5px', color: C.body, lineHeight: 1.7,
          margin: 0, textAlign: 'justify',
        }}>
          {t(summary)}
        </p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        {sec('Experiencia')}
        {experience.map((exp, idx) => (
          <div key={exp.id}>
            {idx > 0 && (
              <div style={{
                margin: '4px 0 14px', textAlign: 'center',
                fontSize: '8px', color: C.border, letterSpacing: '6px',
              }}>
                • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • •
              </div>
            )}
            <div style={{ marginBottom: '14px' }}>
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'baseline', gap: '8px',
              }}>
                <span style={{
                  fontSize: '11px', fontWeight: 600, color: C.dark,
                  lineHeight: 1.3, flex: '1 1 auto',
                }}>
                  {t(exp.role)}
                </span>
                <span style={{
                  fontSize: '8.5px', color: C.muted, whiteSpace: 'nowrap',
                  lineHeight: 1.3, flexShrink: 0,
                }}>
                  {exp.startDate} – {endText(exp)}
                </span>
              </div>
              <div style={{
                fontSize: '9.5px', color: C.accent,
                marginTop: '2px', marginBottom: '6px', lineHeight: 1.4,
              }}>
                {exp.company} · {t(exp.location)}
              </div>
              {exp.highlights.map((h, i) => (
                <div key={i} style={{
                  display: 'flex', gap: '8px',
                  marginBottom: '3px', lineHeight: 1.6,
                  paddingLeft: '14px',
                }}>
                  <span style={{ color: C.accent, fontSize: '9px', flexShrink: 0, lineHeight: 1.6 }}>▸</span>
                  <span style={{ fontSize: '9px', color: C.body, lineHeight: 1.6 }}>{t(h)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: '20px' }}>
        {sec('Habilidades')}
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          {skills.map((group) => (
            <div key={t(group.category)} style={{ width: '50%', marginBottom: '8px' }}>
              <div style={{
                fontSize: '8.5px', fontWeight: 600, color: C.accent,
                textTransform: 'uppercase', letterSpacing: '0.04em',
                marginBottom: '4px', lineHeight: 1.3,
              }}>
                {t(group.category)}
              </div>
              {group.items.map((item) => (
                <div key={t(item)} style={{
                  fontSize: '9px', color: C.body,
                  marginBottom: '2px', paddingLeft: '12px',
                  lineHeight: 1.5,
                }}>
                  • {t(item)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '16px' }}>
        {sec('Educación')}
        {education.map((edu) => (
          <div key={edu.id} style={{ marginBottom: '10px' }}>
            <div style={{ fontSize: '10.5px', fontWeight: 600, color: C.dark, lineHeight: 1.3 }}>
              {t(edu.degree)}
            </div>
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'baseline', gap: '8px', marginTop: '1px',
            }}>
              <span style={{ fontSize: '9.5px', color: C.body, lineHeight: 1.4 }}>
                {edu.institution}
              </span>
              <span style={{
                fontSize: '8.5px', color: C.muted, whiteSpace: 'nowrap',
                lineHeight: 1.3, flexShrink: 0,
              }}>
                {edu.startDate} – {edu.endDate}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: '1px', background: C.border, marginBottom: '8px' }} />
      <div style={{ fontSize: '8px', color: C.border, lineHeight: 1.3, textAlign: 'right' }}>
        {t(personal.lastUpdated)}
      </div>
    </div>
  )
}
