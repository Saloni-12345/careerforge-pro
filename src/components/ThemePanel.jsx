import { Palette, Type, Layout, FileText } from "lucide-react";

export function ThemePanel({ theme, setTheme }) {
  return (
    <div className="d-flex flex-wrap gap-4 p-3 bg-white border-bottom shadow-sm no-print z-2">
      <div className="d-flex flex-column gap-1">
        <label className="text-secondary fw-bold text-uppercase d-flex align-items-center gap-1" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>
          <Palette size={14} /> Brand Color
        </label>
        <select 
          className="form-select form-select-sm shadow-none"
          value={theme.color}
          onChange={(e) => setTheme({...theme, color: e.target.value})}
        >
          <option value="indigo">Indigo Modern (Default)</option>
          <option value="emerald">Emerald Success</option>
          <option value="rose">Rose Impact</option>
          <option value="slate">Slate Executive</option>
        </select>
      </div>

      <div className="d-flex flex-column gap-1">
        <label className="text-secondary fw-bold text-uppercase d-flex align-items-center gap-1" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>
          <Type size={14} /> Typography
        </label>
        <select 
          className="form-select form-select-sm shadow-none"
          value={theme.font}
          onChange={(e) => setTheme({...theme, font: e.target.value})}
        >
          <option value="sans">Sans Serif (Inter)</option>
          <option value="serif">Editorial Serif (Playfair)</option>
          <option value="mono">Technical (JetBrains Mono)</option>
        </select>
      </div>

      <div className="d-flex flex-column gap-1">
        <label className="text-secondary fw-bold text-uppercase d-flex align-items-center gap-1" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>
          <FileText size={14} /> Template
        </label>
        <select 
          className="form-select form-select-sm shadow-none"
          value={theme.template || "modern"}
          onChange={(e) => setTheme({...theme, template: e.target.value})}
        >
          <option value="modern">Modern (Default)</option>
          <option value="classic">Classic Professional</option>
          <option value="minimal">Minimalist</option>
        </select>
      </div>

      <div className="d-flex flex-column gap-1">
        <label className="text-secondary fw-bold text-uppercase d-flex align-items-center gap-1" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>
          <Layout size={14} /> Workspace Layout
        </label>
        <select 
          className="form-select form-select-sm shadow-none"
          value={theme.layout}
          onChange={(e) => setTheme({...theme, layout: e.target.value})}
        >
          <option value="split">Side-by-Side (Split)</option>
          <option value="stacked">Vertical (Stacked)</option>
        </select>
      </div>
    </div>
  );
}
