import { Mail, Phone, Link as LinkIcon } from "lucide-react";
import { themeColors } from "../lib/theme";

export function ResumePreview({ data, themeColor, template = "modern" }) {
  const colorTheme = themeColors[themeColor] || themeColors.indigo;

  if (template === "classic") {
    return <ClassicTemplate data={data} colorTheme={colorTheme} />;
  }

  if (template === "minimal") {
    return <MinimalTemplate data={data} colorTheme={colorTheme} />;
  }

  return <ModernTemplate data={data} colorTheme={colorTheme} />;
}

function ModernTemplate({ data, colorTheme }) {
  return (
    <div className="w-100 bg-white min-vh-100 mx-auto p-5 border print-no-shadow" style={{ maxWidth: '816px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      
      {/* Header */}
      <div className="text-center mb-4 pb-4 border-bottom border-3" style={{ borderColor: colorTheme.main }}>
        <h1 className="h1 fw-bold text-uppercase" style={{ letterSpacing: '0.15em', color: colorTheme.textDark }}>
          {data.personalInfo.fullName || "Your Name"}
        </h1>
        <div className="d-flex flex-wrap justify-content-center gap-3 small fw-medium" style={{ letterSpacing: '0.05em' }}>
          {data.personalInfo.email && (
            <span className="d-flex align-items-center gap-1 text-muted">
              <Mail size={14} style={{ color: colorTheme.main }} />
              {data.personalInfo.email}
            </span>
          )}
          {data.personalInfo.phone && (
            <span className="d-flex align-items-center gap-1 text-muted">
              <Phone size={14} style={{ color: colorTheme.main }} />
              {data.personalInfo.phone}
            </span>
          )}
          {data.personalInfo.links && (
            <span className="d-flex align-items-center gap-1 text-muted">
              <LinkIcon size={14} style={{ color: colorTheme.main }} />
              {data.personalInfo.links}
            </span>
          )}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="mb-4">
          <p className="text-secondary lh-lg mb-0" style={{ fontSize: '0.95rem' }}>
            {data.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-4">
          <h2 className="h5 fw-bold text-uppercase border-bottom pb-2 mb-3" style={{ letterSpacing: '0.1em', color: colorTheme.main, borderColor: colorTheme.light }}>
            Professional Experience
          </h2>
          <div className="d-flex flex-column gap-4">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="d-flex justify-content-between align-items-baseline mb-1">
                  <h3 className="h6 fw-bold text-dark mb-0">{exp.role}</h3>
                  <span className="small fw-bold" style={{ color: colorTheme.main }}>
                    {exp.startDate} - {exp.endDate}
                  </span>
                </div>
                <div className="text-secondary fw-medium fst-italic small mb-2">{exp.company}</div>
                <ul className="text-secondary lh-lg ps-4 mb-0" style={{ fontSize: '0.95rem' }}>
                  {exp.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-4">
          <h2 className="h5 fw-bold text-uppercase border-bottom pb-2 mb-3" style={{ letterSpacing: '0.1em', color: colorTheme.main, borderColor: colorTheme.light }}>
            Education
          </h2>
          <div className="d-flex flex-column gap-3">
            {data.education.map((edu) => (
              <div key={edu.id} className="d-flex justify-content-between align-items-baseline">
                <div>
                  <h3 className="h6 fw-bold text-dark mb-1">{edu.degree}</h3>
                  <div className="text-secondary fw-medium small mb-0">{edu.institution}</div>
                </div>
                <span className="small fw-bold" style={{ color: colorTheme.main }}>{edu.year}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {data.skills && (
        <div className="mb-4">
          <h2 className="h5 fw-bold text-uppercase border-bottom pb-2 mb-3" style={{ letterSpacing: '0.1em', color: colorTheme.main, borderColor: colorTheme.light }}>
            Skills
          </h2>
          <p className="text-secondary lh-lg fw-medium mb-0" style={{ fontSize: '0.95rem' }}>
            {data.skills}
          </p>
        </div>
      )}

    </div>
  );
}

function ClassicTemplate({ data, colorTheme }) {
  return (
    <div className="w-100 bg-white min-vh-100 mx-auto py-5 px-5 border print-no-shadow" style={{ maxWidth: '816px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      
      {/* Header */}
      <div className="mb-4">
        <h1 className="display-6 fw-bold mb-2" style={{ color: colorTheme.textDark }}>
          {data.personalInfo.fullName || "Your Name"}
        </h1>
        <div className="d-flex flex-wrap gap-2 text-secondary pb-3 border-bottom border-dark" style={{ fontSize: '0.9rem' }}>
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.email && (data.personalInfo.phone || data.personalInfo.links) && <span className="text-muted">|</span>}
          {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
          {data.personalInfo.phone && data.personalInfo.links && <span className="text-muted">|</span>}
          {data.personalInfo.links && <span>{data.personalInfo.links}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="mb-4">
          <p className="text-secondary lh-lg mb-0" style={{ fontSize: '0.95rem' }}>
            {data.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-4">
          <h2 className="h6 fw-bold border-bottom pb-1 mb-3" style={{ color: colorTheme.main, borderColor: '#dee2e6' }}>
            Professional Experience
          </h2>
          <div className="d-flex flex-column gap-4">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="d-flex justify-content-between align-items-baseline mb-1">
                  <h3 className="h6 fw-bold text-dark mb-0">{exp.role}</h3>
                  <span className="small text-secondary fw-medium">
                    {exp.startDate} – {exp.endDate}
                  </span>
                </div>
                <div className="text-secondary fw-medium small mb-2">{exp.company}</div>
                <ul className="text-secondary lh-lg ps-4 mb-0" style={{ fontSize: '0.95rem' }}>
                  {exp.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-4">
          <h2 className="h6 fw-bold border-bottom pb-1 mb-3" style={{ color: colorTheme.main, borderColor: '#dee2e6' }}>
            Education
          </h2>
          <div className="d-flex flex-column gap-3">
            {data.education.map((edu) => (
              <div key={edu.id} className="d-flex justify-content-between align-items-baseline">
                <div>
                  <h3 className="h6 fw-bold text-dark mb-1">{edu.degree}</h3>
                  <div className="text-secondary small mb-0">{edu.institution}</div>
                </div>
                <span className="small text-secondary fw-medium">{edu.year}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {data.skills && (
        <div className="mb-4">
          <h2 className="h6 fw-bold border-bottom pb-1 mb-2" style={{ color: colorTheme.main, borderColor: '#dee2e6' }}>
            Skills & Expertise
          </h2>
          <p className="text-secondary lh-lg mb-0" style={{ fontSize: '0.95rem' }}>
            {data.skills}
          </p>
        </div>
      )}

    </div>
  );
}

function MinimalTemplate({ data, colorTheme }) {
  return (
    <div className="w-100 bg-white min-vh-100 mx-auto p-5 border print-no-shadow d-flex flex-column flex-md-row gap-5" style={{ maxWidth: '816px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      
      {/* Left Column (Info) */}
      <div className="w-100 d-flex flex-column gap-4" style={{ maxWidth: '240px' }}>
        <div>
          <h1 className="display-6 fw-bolder mb-3 lh-1 text-break" style={{ color: colorTheme.textDark }}>
            {data.personalInfo.fullName || "Your Name"}
          </h1>
          <div className="d-flex flex-column gap-2 small text-secondary">
            {data.personalInfo.email && (
              <span className="d-flex align-items-center gap-2">
                <Mail size={14} style={{ color: colorTheme.muted }} />
                <span className="text-break">{data.personalInfo.email}</span>
              </span>
            )}
            {data.personalInfo.phone && (
              <span className="d-flex align-items-center gap-2">
                <Phone size={14} style={{ color: colorTheme.muted }} />
                {data.personalInfo.phone}
              </span>
            )}
            {data.personalInfo.links && (
              <span className="d-flex align-items-center gap-2">
                <LinkIcon size={14} style={{ color: colorTheme.muted }} />
                <span className="text-break">{data.personalInfo.links}</span>
              </span>
            )}
          </div>
        </div>

        {/* Skills */}
        {data.skills && (
          <div>
            <h2 className="h6 fw-bold text-uppercase mb-2 text-muted" style={{ fontSize: '0.75rem', letterSpacing: '0.1em' }}>
              Skills
            </h2>
            <div className="d-flex flex-wrap gap-1">
              {data.skills.split(',').map((skill, index) => (
                <span key={index} className="badge text-secondary bg-light rounded text-wrap text-start border" style={{ fontSize: '0.8rem' }}>
                  {skill.trim()}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Column (Experience & Education) */}
      <div className="d-flex flex-column gap-4 flex-grow-1">
        
        {/* Summary */}
        {data.summary && (
          <div>
            <h2 className="h6 fw-bold text-uppercase mb-2 text-muted" style={{ fontSize: '0.75rem', letterSpacing: '0.1em' }}>
              Profile
            </h2>
            <p className="text-secondary lh-lg text-break mb-0" style={{ fontSize: '0.95rem' }}>
              {data.summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {data.experience.length > 0 && (
          <div>
            <h2 className="h6 fw-bold text-uppercase mb-3 text-muted" style={{ fontSize: '0.75rem', letterSpacing: '0.1em' }}>
              Experience
            </h2>
            <div className="d-flex flex-column gap-4">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="d-flex justify-content-between align-items-baseline mb-1">
                    <h3 className="h6 fw-bold text-dark mb-0">{exp.role}</h3>
                    <span className="small fw-semibold text-uppercase" style={{ color: colorTheme.main, letterSpacing: '0.05em', fontSize: '0.75rem' }}>
                      {exp.startDate} - {exp.endDate}
                    </span>
                  </div>
                  <div className="text-secondary fw-medium small mb-2">{exp.company}</div>
                  <ul className="text-secondary lh-lg ps-4 mb-0" style={{ fontSize: '0.95rem' }}>
                    {exp.bullets.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <div>
            <h2 className="h6 fw-bold text-uppercase mb-3 text-muted" style={{ fontSize: '0.75rem', letterSpacing: '0.1em' }}>
              Education
            </h2>
            <div className="d-flex flex-column gap-3">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="d-flex justify-content-between align-items-baseline mb-1">
                    <h3 className="h6 fw-bold text-dark mb-0">{edu.degree}</h3>
                    <span className="small fw-semibold text-uppercase" style={{ color: colorTheme.main, letterSpacing: '0.05em', fontSize: '0.75rem' }}>
                      {edu.year}
                    </span>
                  </div>
                  <div className="text-secondary fw-medium small mb-0">{edu.institution}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
