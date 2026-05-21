import { useState } from "react";
import { Sparkles, Plus, Trash2, CheckCircle2, Upload, Loader2, Bot } from "lucide-react";
import { themeClasses } from "../lib/theme";

export function ResumeForm({ data, onChange, themeColor }) {
  const [jobDescription, setJobDescription] = useState("");
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [optimizationResult, setOptimizationResult] = useState(null);

  const colorSet = themeClasses[themeColor] || themeClasses.indigo;

  const handlePersonalChange = (field, value) => {
    onChange({
      ...data,
      personalInfo: { ...data.personalInfo, [field]: value }
    });
  };

  const handleExperienceChange = (id, field, value) => {
    const updated = data.experience.map(exp => {
      if (exp.id === id) {
        if (field === "bullets") {
          return { ...exp, bullets: value.split('\n').filter(b => b.trim() !== '') };
        }
        return { ...exp, [field]: value };
      }
      return exp;
    });
    onChange({ ...data, experience: updated });
  };

  const addExperience = () => {
    onChange({
      ...data,
      experience: [
        ...data.experience,
        { id: `exp-${Date.now()}`, company: "", role: "", startDate: "", endDate: "", bullets: [] }
      ]
    });
  };

  const removeExperience = (id) => {
    onChange({
      ...data,
      experience: data.experience.filter(e => e.id !== id)
    });
  };

  const handleEducationChange = (id, field, value) => {
    const updated = data.education.map(edu => {
      if (edu.id === id) {
        return { ...edu, [field]: value };
      }
      return edu;
    });
    onChange({ ...data, education: updated });
  };

  const addEducation = () => {
    onChange({
      ...data,
      education: [
        ...data.education,
        { id: `edu-${Date.now()}`, institution: "", degree: "", year: "" }
      ]
    });
  }
  
  const removeEducation = (id) => {
    onChange({
      ...data,
      education: data.education.filter(e => e.id !== id)
    });
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);

    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64data = reader.result.split(',')[1];
        const mimeType = file.type;

        const response = await fetch("/api/parse-resume", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fileBase64: base64data, mimeType })
        });
        
        if (!response.ok) throw new Error("Failed to parse");
        const parsedData = await response.json();
        
        onChange({ 
          ...data,
          ...parsedData
        });
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error(err);
      alert("Error parsing resume document.");
    } finally {
      setIsUploading(false);
      e.target.value = null;
    }
  };

  const handleOptimize = async () => {
    if (!jobDescription.trim()) {
      alert("Please paste a Job Description first.");
      return;
    }

    setIsOptimizing(true);
    setOptimizationResult(null);

    try {
      const response = await fetch("/api/optimize-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeData: data, jobDescription })
      });

      if (!response.ok) throw new Error("Failed to optimize");

      const result = await response.json();
      setOptimizationResult(result);

      // Apply the generated bullets automatically
      const updatedExperience = data.experience.map(exp => {
        const optimized = result.rewrittenExperience?.find(r => r.id === exp.id);
        if (optimized && optimized.optimizedBullets) {
          return { ...exp, bullets: optimized.optimizedBullets };
        }
        return exp;
      });

      const updatedSummary = result.optimizedSummary || data.summary;

      onChange({
        ...data,
        summary: updatedSummary,
        experience: updatedExperience
      });

    } catch (err) {
      console.error(err);
      alert("Failed to analyze and optimize. Check console for details.");
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <div className="d-flex flex-column gap-5">
      
      {/* Upload Image/PDF Section */}
      <section className="bg-light p-4 rounded border">
        <div className="d-flex align-items-center gap-3 mb-3">
          <div className="p-2 bg-white rounded shadow-sm border text-primary">
             <Upload size={20} />
          </div>
          <div>
            <h2 className="h6 fw-bold text-dark mb-0">
              Import Existing Resume
            </h2>
            <p className="small text-secondary mb-0">Upload an image or PDF to extract your data automatically.</p>
          </div>
        </div>
        
        <div className="mt-3 position-relative">
          <input 
            type="file" 
            accept="image/*,application/pdf"
            onChange={handleFileUpload} 
            className="form-control form-control-sm"
            disabled={isUploading}
          />
          {isUploading && (
            <div className="position-absolute top-0 start-0 w-100 h-100 bg-white bg-opacity-75 d-flex align-items-center justify-content-center rounded z-3">
              <span className="d-flex align-items-center gap-2 fw-medium text-secondary small">
                <Loader2 className="spinner-border spinner-border-sm" /> Extracting data via AI...
              </span>
            </div>
          )}
        </div>
      </section>

      {/* ATS & Job Description Section */}
      <section className="bg-white p-4 rounded border shadow-sm">
        <div className="d-flex align-items-center gap-3 mb-3">
          <div className="p-2 bg-light rounded shadow-sm border text-primary">
             <Bot size={20} />
          </div>
          <div>
            <h2 className="h6 fw-bold text-dark mb-0">
              AI Job Matcher
            </h2>
            <p className="small text-secondary mb-0">Paste a Job Description to rewrite and optimize bullets.</p>
          </div>
        </div>
        
        {optimizationResult && (
          <div className="mb-4 bg-white p-3 rounded border shadow-sm position-relative overflow-hidden border-start border-primary border-4">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div className="d-flex align-items-center justify-content-center bg-light text-primary fw-bold rounded-circle fs-5" style={{width: '56px', height: '56px'}}>
                {optimizationResult.atsScore}
              </div>
              <div>
                <h3 className="h6 fw-bold text-dark mb-0">Estimated ATS Score</h3>
                <p className="small text-secondary mb-0">Based on semantic keyword matching</p>
              </div>
            </div>
            {optimizationResult.missingKeywords?.length > 0 && (
              <div>
                <span className="small fw-semibold text-secondary text-uppercase d-block mb-2 text-muted">Keywords Successfully Injected</span>
                <div className="d-flex flex-wrap gap-2">
                  {optimizationResult.missingKeywords.map((kw, i) => (
                    <span key={i} className="badge bg-success bg-opacity-10 text-success border border-success">
                      + {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div className="mt-3 small text-primary fw-medium d-flex align-items-center gap-2">
              <CheckCircle2 size={16} />
              Automagically rewrote your summary and bullet points!
            </div>
          </div>
        )}

        <div className="d-flex flex-column gap-3">
          <div>
            <textarea
              className="form-control text-secondary bg-light"
              style={{ minHeight: '140px' }}
              placeholder="Paste the target job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </div>
          <button
            onClick={handleOptimize}
            disabled={isOptimizing}
            className="btn btn-primary d-flex justify-content-center align-items-center gap-2 fw-semibold w-100"
          >
            {isOptimizing ? (
              <>
                <Loader2 size={16} className="spinner-border spinner-border-sm" />
                Analyzing & Rewriting...
              </>
            ) : (
              <>
                <Sparkles size={16} />
                Analyze JD & Auto-Rewrite Bullets
              </>
            )}
          </button>
        </div>
      </section>

      {/* Manual Data Entry Sections */}
      <section>
        <h3 className="h6 fw-bold text-dark border-bottom pb-2 mb-3">Personal Info</h3>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label small fw-medium text-secondary">Full Name</label>
            <input type="text" value={data.personalInfo.fullName} onChange={e => handlePersonalChange('fullName', e.target.value)} className="form-control form-control-sm" />
          </div>
          <div className="col-md-6">
            <label className="form-label small fw-medium text-secondary">Email</label>
            <input type="email" value={data.personalInfo.email} onChange={e => handlePersonalChange('email', e.target.value)} className="form-control form-control-sm" />
          </div>
          <div className="col-md-6">
            <label className="form-label small fw-medium text-secondary">Phone</label>
             <input type="text" value={data.personalInfo.phone} onChange={e => handlePersonalChange('phone', e.target.value)} className="form-control form-control-sm" />
          </div>
           <div className="col-md-6">
            <label className="form-label small fw-medium text-secondary">Links</label>
             <input type="text" value={data.personalInfo.links} onChange={e => handlePersonalChange('links', e.target.value)} className="form-control form-control-sm" />
          </div>
        </div>
      </section>

      <section>
        <h3 className="h6 fw-bold text-dark border-bottom pb-2 mb-3">Professional Summary</h3>
        <textarea
          value={data.summary}
          onChange={e => onChange({...data, summary: e.target.value})}
          className="form-control form-control-sm"
          style={{ minHeight: '100px' }}
        />
      </section>

      <section>
        <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
          <h3 className="h6 fw-bold text-dark mb-0">Experience</h3>
          <button onClick={addExperience} className="btn btn-link btn-sm text-primary text-decoration-none d-flex align-items-center gap-1 p-0 fw-semibold">
             <Plus size={16} /> Add Experience
          </button>
        </div>
        
        <div className="d-flex flex-column gap-4">
          {data.experience.map((exp) => (
            <div key={exp.id} className="p-3 border rounded bg-light position-relative">
              <button onClick={() => removeExperience(exp.id)} className="btn-close position-absolute top-0 end-0 m-3" aria-label="Close"></button>
              <div className="row g-3 mb-3 pr-4">
                 <div className="col-md-6">
                  <label className="form-label small fw-medium text-secondary">Company</label>
                  <input type="text" value={exp.company} onChange={e => handleExperienceChange(exp.id, 'company', e.target.value)} className="form-control form-control-sm" />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-medium text-secondary">Role</label>
                  <input type="text" value={exp.role} onChange={e => handleExperienceChange(exp.id, 'role', e.target.value)} className="form-control form-control-sm" />
                </div>
                 <div className="col-md-6">
                  <label className="form-label small fw-medium text-secondary">Start Date</label>
                  <input type="text" value={exp.startDate} onChange={e => handleExperienceChange(exp.id, 'startDate', e.target.value)} className="form-control form-control-sm" />
                </div>
                 <div className="col-md-6">
                  <label className="form-label small fw-medium text-secondary">End Date</label>
                  <input type="text" value={exp.endDate} onChange={e => handleExperienceChange(exp.id, 'endDate', e.target.value)} className="form-control form-control-sm" />
                </div>
              </div>
              
              <div>
                <label className="d-flex justify-content-between mb-1">
                  <span className="small fw-medium text-secondary">Bullet Points</span>
                  <span className="small text-muted">One per line</span>
                </label>
                <textarea
                  value={exp.bullets.join('\n')}
                  onChange={e => handleExperienceChange(exp.id, 'bullets', e.target.value)}
                  className={`form-control form-control-sm ${optimizationResult ? 'border-success bg-success bg-opacity-10' : ''}`}
                  style={{ minHeight: '140px' }}
                  placeholder="Led a team of..."
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
         <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
          <h3 className="h6 fw-bold text-dark mb-0">Education</h3>
          <button onClick={addEducation} className="btn btn-link btn-sm text-primary text-decoration-none d-flex align-items-center gap-1 p-0 fw-semibold">
             <Plus size={16} /> Add Education
          </button>
        </div>

        <div className="d-flex flex-column gap-3">
          {data.education.map((edu) => (
             <div key={edu.id} className="p-3 border rounded bg-light position-relative">
               <button onClick={() => removeEducation(edu.id)} className="btn-close position-absolute top-0 end-0 m-3" aria-label="Close"></button>
              <div className="row g-3 pe-4">
                 <div className="col-md-6">
                  <label className="form-label small fw-medium text-secondary">Institution</label>
                  <input type="text" value={edu.institution} onChange={e => handleEducationChange(edu.id, 'institution', e.target.value)} className="form-control form-control-sm" />
                </div>
                 <div className="col-md-6">
                  <label className="form-label small fw-medium text-secondary">Degree</label>
                  <input type="text" value={edu.degree} onChange={e => handleEducationChange(edu.id, 'degree', e.target.value)} className="form-control form-control-sm" />
                </div>
                 <div className="col-12">
                  <label className="form-label small fw-medium text-secondary">Year</label>
                  <input type="text" value={edu.year} onChange={e => handleEducationChange(edu.id, 'year', e.target.value)} className="form-control form-control-sm" />
                </div>
              </div>
             </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="h6 fw-bold text-dark border-bottom pb-2 mb-3">Skills</h3>
        <textarea
          value={data.skills}
          onChange={e => onChange({...data, skills: e.target.value})}
          className="form-control form-control-sm"
          style={{ minHeight: '80px' }}
          placeholder="Comma separated: React, Python, Management..."
        />
      </section>
      
      <div className="pb-5"></div>

    </div>
  );
}
