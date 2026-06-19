import './PdfViewer.css';

export default function PdfViewer({ fileUrl, title }) {
  if (!fileUrl) return null;

  return (
    <div className="pdf-viewer-container glass-panel animate-fade-in">
      <div className="pdf-header">
        <div className="pdf-title-bar">
          <span className="pdf-icon">📄</span>
          <h3>{title}</h3>
        </div>
        <div className="pdf-actions">
          <a href={fileUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            <span className="icon">⬇️</span> Download PDF
          </a>
        </div>
      </div>
      
      <div className="pdf-content">
        <object
          data={`${fileUrl}#toolbar=0&navpanes=0&scrollbar=0`}
          type="application/pdf"
          width="100%"
          height="100%"
          className="pdf-object"
        >
          <div className="pdf-fallback">
            <p>Your browser doesn't support built-in PDF rendering.</p>
            <a href={fileUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Click here to view the PDF
            </a>
          </div>
        </object>
      </div>
    </div>
  );
}
