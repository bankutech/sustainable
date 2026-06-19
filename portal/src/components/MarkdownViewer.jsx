import { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import mermaid from 'mermaid';
import './MarkdownViewer.css';

// Initialize mermaid
mermaid.initialize({
  startOnLoad: false,
  theme: 'dark',
  securityLevel: 'loose',
  fontFamily: 'Inter, sans-serif'
});

function Mermaid({ chart }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current && chart) {
      // Clear previous
      containerRef.current.innerHTML = '';
      const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
      mermaid.render(id, chart)
        .then((result) => {
          if (containerRef.current) {
            containerRef.current.innerHTML = result.svg;
          }
        })
        .catch((e) => {
          console.error('Mermaid render error', e);
        });
    }
  }, [chart]);

  return <div ref={containerRef} className="mermaid-diagram" style={{ margin: '2rem 0', display: 'flex', justifyContent: 'center' }} />;
}

export default function MarkdownViewer({ fileUrl, title }) {
  const [content, setContent] = useState('');

  useEffect(() => {
    fetch(fileUrl)
      .then((res) => res.text())
      .then((text) => setContent(text))
      .catch((err) => console.error('Error fetching markdown:', err));
  }, [fileUrl]);

  return (
    <div className="markdown-viewer-container glass-panel animate-fade-in">
      <div className="md-header">
        <div className="md-title-bar">
          <span className="md-icon">📝</span>
          <h3>{title}</h3>
        </div>
      </div>
      
      <div className="md-content">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            code(props) {
              const { children, className, node, ...rest } = props;
              const match = /language-(\w+)/.exec(className || '');
              if (match && match[1] === 'mermaid') {
                return <Mermaid chart={String(children).replace(/\n$/, '')} />;
              }
              return (
                <code className={className} {...rest}>
                  {children}
                </code>
              );
            }
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
