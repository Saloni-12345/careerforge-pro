import { useState } from "react";
import { ResumeForm } from "./components/ResumeForm";
import { ResumePreview } from "./components/ResumePreview";
import { ThemePanel } from "./components/ThemePanel";
import { initialData } from "./lib/initialData";
import { Sparkles, Printer } from "lucide-react";
import { themeClasses } from "./lib/theme";

export default function App() {
  const [resumeData, setResumeData] = useState(initialData);
  const [theme, setTheme] = useState({
    color: "indigo",
    font: "sans",
    layout: "split",
    template: "modern",
  });

  const fontStyleMap = {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    serif: 'Georgia, Cambria, "Times New Roman", Times, serif',
    mono: 'Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
  };

  const colorSet = themeClasses[theme.color] || themeClasses.indigo;

  return (
    <div className="vh-100 d-flex flex-column bg-light overflow-hidden" style={{ fontFamily: fontStyleMap[theme.font] }}>
      <header className="bg-white border-bottom px-4 py-3 d-flex align-items-center justify-content-between sticky-top z-3 no-print flex-shrink-0">
        <div className="d-flex align-items-center gap-3">
          <div className={`${colorSet.bg} p-2 rounded`} style={{ color: 'white' }}>
            <Sparkles size={20} />
          </div>
          <div>
            <h1 className="h5 mb-0 fw-bold text-dark">CareerForge Pro</h1>
            <p className="text-secondary small mb-0 fw-medium">AI Resume Architect</p>
          </div>
        </div>
        <div className="d-flex align-items-center gap-3">
           <button onClick={() => window.print()} className="btn btn-dark btn-sm d-flex align-items-center gap-2 shadow-sm fw-medium">
             <Printer size={16}/> Export PDF
           </button>
        </div>
      </header>

      <div className="d-flex flex-column flex-grow-1 overflow-hidden custom-print-area">
        <ThemePanel theme={theme} setTheme={setTheme} />

        <main className={`flex-grow-1 d-flex overflow-hidden custom-print-area ${theme.layout === 'stacked' ? 'flex-column' : 'flex-column flex-lg-row'}`}>
          {/* Left Side: Editor */}
          <div className={`bg-white ${theme.layout === 'split' ? 'border-end' : 'w-100 border-bottom'} p-4 p-lg-5 overflow-auto no-print`} style={{ flex: theme.layout === 'split' ? '0 0 45%' : 'auto' }}>
            <div className="mx-auto" style={{ maxWidth: '800px' }}>
              <ResumeForm data={resumeData} onChange={setResumeData} themeColor={theme.color} />
            </div>
          </div>

          {/* Right Side: Live Preview */}
          <div className={`flex-grow-1 bg-secondary bg-opacity-25 overflow-auto p-3 p-lg-5 d-flex justify-content-center align-items-start custom-print-area`}>
            <ResumePreview data={resumeData} themeColor={theme.color} template={theme.template} />
          </div>
        </main>
      </div>
    </div>
  );
}
