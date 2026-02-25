import { useRef } from 'react';
import html2canvas from 'html2canvas';

export default function SnippetCard({ url, filename, onClose }) {
    const iframeRef = useRef(null);

    const handleDownload = async () => {
        if (!iframeRef.current) return;
        try {
            // Need to reach into the iframe's document body to take the screenshot
            const iframeDoc = iframeRef.current.contentDocument || iframeRef.current.contentWindow.document;
            const elementToCapture = iframeDoc.querySelector('.content') || iframeDoc.body;

            const canvas = await html2canvas(elementToCapture, {
                scale: 2,
                backgroundColor: null,
                useCORS: true
            });
            const dataUrl = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.download = filename.replace(/\.[^.]+$/, '') + '.png';
            link.href = dataUrl;
            link.click();
        } catch (err) {
            console.error('Screenshot failed:', err);
            alert('Could not download image. Cross-origin restrictions might prevent capturing iframes.');
        }
    };

    return (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
            <div className="modal-inner" style={{ maxWidth: '1160px', width: '100%' }}>

                <div className="modal-actions" style={{ marginBottom: '16px' }}>
                    <button className="btn-close" onClick={onClose}>✕ Close</button>
                    <button className="btn-download" onClick={handleDownload}>⬇ Download PNG (Beta)</button>
                </div>

                {/* Render the actual raw HTML page inside an iframe so the custom themes (Dark/Light) work! */}
                <div className="iframe-container" style={{
                    width: '100%',
                    height: '85vh',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    background: '#fff',
                    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'
                }}>
                    <iframe
                        ref={iframeRef}
                        src={url}
                        style={{ width: '100%', height: '100%', border: 'none' }}
                        title="Snippet Preview"
                    />
                </div>

            </div>
        </div>
    );
}
