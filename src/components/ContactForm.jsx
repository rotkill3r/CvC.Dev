import { useState } from 'react'
import emailjs from '@emailjs/browser'

const SERVICE_ID = 's_lrzooph'
const TEMPLATE_NOTIFY = 'template_29853f9'
const TEMPLATE_AUTO = 'template_4zp0bmo'
const PUBLIC_KEY = 'crQdEu-2AgOrNL7ew'

export default function ContactForm({ lang, phone, autoFocus }) {
  const [status, setStatus] = useState('idle')
  const isEs = lang === 'es'

  const txt = {
    es: {
      title: '¿Interesado en mi perfil?',
      name: 'Tu nombre',
      email: 'Tu correo electrónico',
      submit: 'Enviar interés',
      sending: 'Enviando...',
      success: '¡Gracias! Te contactaré pronto.',
      error: 'Error al enviar. Revisa la consola (F12) o inténtalo de nuevo.',
    },
    en: {
      title: 'Interested in my profile?',
      name: 'Your name',
      email: 'Your email',
      submit: 'Send interest',
      sending: 'Sending...',
      success: "Thanks! I'll get back to you soon.",
      error: 'Send failed. Check the console (F12) or try again.',
    },
  }
  const t = txt[lang] || txt.en

  const phoneClean = phone ? phone.replace(/[^\d]/g, '') : ''

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('submitting')
    const f = e.target
    try {
      await emailjs.send(
        SERVICE_ID, TEMPLATE_NOTIFY,
        {
          name: f.name.value.trim(),
          email: f.email.value.trim(),
          phone: phoneClean,
          to_email: 'sebpowerop@hotmail.com',
          date: new Date().toLocaleString(isEs ? 'es-CO' : 'en-US'),
        },
        PUBLIC_KEY
      )
      await emailjs.send(
        SERVICE_ID, TEMPLATE_AUTO,
        {
          name: f.name.value.trim(),
          email: f.email.value.trim(),
          phone: phoneClean,
          to_email: f.email.value.trim(),
        },
        PUBLIC_KEY
      )
      setStatus('success')
    } catch (err) {
      console.error('EmailJS error:', err?.text || err?.message || err)
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="form-success">
        <div className="form-success__icon">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <p className="form-success__text">{t.success}</p>

        <style>{`
          .form-success { text-align: center; padding: 32px 0; }
          .form-success__icon {
            width: 64px; height: 64px; margin: 0 auto 16px;
            background: var(--accent-light); border-radius: 50%;
            display: flex; align-items: center; justify-content: center;
          }
          .form-success__text {
            font-family: var(--font-display); font-size: 1.1rem;
            color: var(--text-primary); line-height: 1.4;
          }
        `}</style>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3 className="form__title">{t.title}</h3>

      <label className="form__field">
        <span className="form__label">{t.name}</span>
        <input
          type="text" name="name" required
          className="form__input" placeholder={t.name}
          disabled={status === 'submitting'} autoFocus={autoFocus}
        />
      </label>

      <label className="form__field">
        <span className="form__label">{t.email}</span>
        <input
          type="email" name="email" required
          className="form__input" placeholder={t.email}
          disabled={status === 'submitting'}
        />
      </label>

      <button
        type="submit"
        className="btn btn--primary form__btn"
        disabled={status === 'submitting'}
      >
        {status === 'submitting' && <span className="form__spinner" />}
        {status === 'submitting' ? t.sending : t.submit}
      </button>

      {status === 'error' && <p className="form__error">{t.error}</p>}

      <style>{`
        .form { display: flex; flex-direction: column; gap: var(--space-md); }
        .form__title {
          font-family: var(--font-display); font-size: 1.15rem;
          color: var(--text-primary); margin-bottom: var(--space-lg);
        }
        .form__title::after {
          content: '';
          display: block;
          width: 40px;
          height: 3px;
          background: var(--accent-hover);
          border-radius: 2px;
          margin-top: 8px;
        }
        .form__field { display: flex; flex-direction: column; gap: 6px; }
        .form__label {
          font-size: 0.8rem; font-weight: 600; color: var(--text-secondary);
          text-transform: uppercase; letter-spacing: 0.04em;
        }
        .form__input {
          width: 100%; padding: 12px 16px;
          border-radius: var(--radius-sm); border: 1px solid var(--border);
          background: var(--bg-primary); color: var(--text-primary);
          font-size: 0.95rem; outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .form__input:focus {
          border-color: var(--accent-hover);
          box-shadow: 0 0 0 3px var(--accent-light);
        }
        .form__input::placeholder { color: var(--text-muted); }
        .form__input:disabled { opacity: 0.6; cursor: not-allowed; }
        .form__btn { width: 100%; justify-content: center; }
        .form__spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff; border-radius: 50%;
          animation: spin 0.6s linear infinite; margin-right: 8px;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .form__error {
          color: #dc2626; font-size: 0.85rem;
          text-align: center; margin: 0; line-height: 1.4;
        }
      `}</style>
    </form>
  )
}
