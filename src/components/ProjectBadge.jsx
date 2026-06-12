import { toolIcons } from '../data/tool-icons.jsx'

const techColors = {
  'Adobe Premiere Pro': { bg: '#0078D4', text: '#e8f0fe' },
  'DaVinci Resolve': { bg: '#00A86B', text: '#e8f8f0' },
  'After Effects': { bg: '#7c3aed', text: '#f0e8ff' },
  'CapCut': { bg: '#FF4757', text: '#fff0f0' },
  'CapCut AI': { bg: '#FF4757', text: '#fff0f0' },
  'Canva Pro': { bg: '#6B5B95', text: '#f0edf5' },
  'Canva': { bg: '#6B5B95', text: '#f0edf5' },
  'Illustrator': { bg: '#FF9A00', text: '#fff8e8' },
  'Claude': { bg: '#D97706', text: '#fff8e8' },
  'ChatGPT': { bg: '#10A37F', text: '#e8f8f4' },
  'GitHub Copilot': { bg: '#6E40C9', text: '#f0e8ff' },
  'YouTube Studio': { bg: '#FF0000', text: '#fff0f0' },
  'LinkedIn': { bg: '#0A66C2', text: '#e8f0fa' },
  'Notion': { bg: '#1a1a1a', text: '#f0f0f0' },
  'YouTube / Shorts': { bg: '#FF0000', text: '#fff0f0' },
  'Instagram Reels': { bg: '#E4405F', text: '#ffe8ec' },
  'TikTok': { bg: '#1a1a1a', text: '#f0f0f0' },
  'Content Scheduling': { bg: '#0097B2', text: '#e8f8fa' },
  'Automation': { bg: '#5B21B6', text: '#f0e8ff' },
  'Color Correction': { bg: '#00BCD4', text: '#e8fafe' },
  'Sound Design': { bg: '#9C27B0', text: '#f0e8ff' },
  'Motion Graphics': { bg: '#FF5722', text: '#fff0e8' },
  'B-Roll': { bg: '#4CAF50', text: '#e8f8e8' },
  'Subtitles': { bg: '#607D8B', text: '#eef2f4' },
  'SEO for YouTube': { bg: '#FF6F00', text: '#fff8e8' },
  'Premiere Pro': { bg: '#0078D4', text: '#e8f0fe' },
  'Adobe Premiere': { bg: '#0078D4', text: '#e8f0fe' },
  'HubSpot': { bg: '#FF7A59', text: '#fff8f5' },
  'Salesforce': { bg: '#00A1E0', text: '#e8f6fb' },
  'Zoho CRM': { bg: '#E4254F', text: '#ffe8ed' },
  'Pipedrive': { bg: '#14A800', text: '#e8fae8' },
  'Freshsales': { bg: '#0095D6', text: '#e8f7fb' },
  'Brevo': { bg: '#0B996E', text: '#e8faf3' },
  'Mailchimp': { bg: '#FFE01B', text: '#5a4e00' },
  'ActiveCampaign': { bg: '#00B289', text: '#e8faf5' },
  'MailerLite': { bg: '#003545', text: '#e8f0f2' },
  'Adobe InDesign': { bg: '#FF3366', text: '#ffe8ee' },
  'Adobe Acrobat Pro': { bg: '#EC1C24', text: '#ffe8e8' },
  'Figma': { bg: '#F24E1E', text: '#fff0e8' },
  'Affinity Publisher': { bg: '#1B96D2', text: '#e8f5fa' },
  'Microsoft Office': { bg: '#D83B01', text: '#fff0e8' },
  'WordPress': { bg: '#21759B', text: '#e8f2f7' },
}

const defaultColor = { bg: '#6B7280', text: '#f0f0f0' }

export default function ProjectBadge({ label }) {
  const colors = techColors[label] || defaultColor
  const icon = toolIcons[label]

  return (
    <span className="project-badge" style={{ '--badge-bg': colors.bg, '--badge-text': colors.text }}>
      {icon && (
        <svg className="project-badge__icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {icon}
        </svg>
      )}
      {label}
      <style>{`
        .project-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px 12px;
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 600;
          background: color-mix(in srgb, var(--badge-bg) 12%, transparent);
          color: var(--badge-bg);
          border: 1px solid color-mix(in srgb, var(--badge-bg) 25%, transparent);
          transition: all 0.25s ease;
          cursor: default;
          letter-spacing: 0.01em;
          white-space: nowrap;
        }

        .project-badge__icon {
          flex-shrink: 0;
          opacity: 0.85;
        }

        @supports not (color: color-mix(in srgb, red, transparent)) {
          .project-badge {
            background: var(--badge-bg);
            color: var(--badge-text);
            opacity: 0.85;
          }
        }

        .project-badge:hover {
          transform: translateY(-2px) scale(1.04);
          box-shadow: 0 4px 12px color-mix(in srgb, var(--badge-bg) 30%, transparent);
          background: color-mix(in srgb, var(--badge-bg) 20%, transparent);
        }

        .project-badge:hover .project-badge__icon {
          opacity: 1;
        }
      `}</style>
    </span>
  )
}
