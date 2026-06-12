import { useState, useCallback } from 'react'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'
import CVHTML from './CVHTML'
import { locales } from '../data/locales'

export default function DownloadCV({ cvData, lang }) {
  const [loading, setLoading] = useState(false)
  const txt = locales[lang].downloadCV

  const handleDownload = useCallback(async () => {
    if (loading) return
    setLoading(true)
    try {
      const input = document.getElementById('cv-content')
      if (!input) throw new Error('CV content not found')

      const canvas = await html2canvas(input, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      })

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pdfW = pdf.internal.pageSize.getWidth()
      const pdfH = (canvas.height * pdfW) / canvas.width
      pdf.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH)
      pdf.save('Sebastian_Velasquez_CV.pdf')
    } catch (err) {
      console.error('Error generating PDF:', err)
    } finally {
      setLoading(false)
    }
  }, [cvData, lang, loading])

  return (
    <div className="download-cv">
      <CVHTML cvData={cvData} lang={lang} />
      <button
        onClick={handleDownload}
        disabled={loading}
        className={`download-cv__btn ${loading ? 'download-cv__btn--loading' : ''}`}
      >
        {loading ? txt.label : txt.btn}
      </button>
      <style>{`
        .download-cv {
          margin-top: var(--space-md);
          text-align: center;
        }
        .download-cv__btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          font-weight: 500;
          color: var(--text-muted);
          padding: 6px 16px;
          border-radius: var(--radius-sm);
          transition: all 0.25s;
          cursor: pointer;
          border: 1px solid var(--border);
          background: transparent;
          font-family: inherit;
        }
        .download-cv__btn:hover:not(:disabled) {
          color: var(--accent-hover);
          border-color: var(--accent);
          background: var(--accent-light);
          transform: translateY(-1px);
        }
        .download-cv__btn--loading {
          opacity: 0.5;
          pointer-events: none;
        }
      `}</style>
    </div>
  )
}
