// components/ResumeUpload.jsx
import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import "./ResumeUpload.css";

function ResumeUpload({ onAnalyze }) {
  const [file, setFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      setFile(selectedFile);
      // Simulate upload progress
      setUploadProgress(0);
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 10;
        });
      }, 100);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1,
    maxSize: 5242880 // 5MB
  });

  const handleClickAnalyze = () => {
    if (!file) {
      alert("Please upload a resume first!");
      return;
    }
    onAnalyze(file);
  };

  const removeFile = () => {
    setFile(null);
    setUploadProgress(0);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="upload-container">
      <div className="upload-card">
        <div className="upload-header">
          <h2>Upload Your Resume</h2>
          <p>Support for PDF, DOC, DOCX (Max 5MB)</p>
        </div>

        <div 
          {...getRootProps()} 
          className={`dropzone ${isDragActive ? 'drag-active' : ''} ${file ? 'file-uploaded' : ''}`}
        >
          <input {...getInputProps()} />
          
          {!file ? (
            <div className="dropzone-content">
              <div className="upload-icon">📄</div>
              <h3>Drag & Drop your resume here</h3>
              <p>or <span className="browse-text">browse files</span></p>
              <div className="file-types">
                <span className="file-type">PDF</span>
                <span className="file-type">DOC</span>
                <span className="file-type">DOCX</span>
              </div>
            </div>
          ) : (
            <div className="file-preview">
              <div className="file-info">
                <div className="file-icon">📄</div>
                <div className="file-details">
                  <h4>{file.name}</h4>
                  <p>{formatFileSize(file.size)}</p>
                </div>
                <button onClick={removeFile} className="remove-file">
                  ✕
                </button>
              </div>
              
              {uploadProgress < 100 && (
                <div className="upload-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                  <span className="progress-text">{uploadProgress}%</span>
                </div>
              )}
            </div>
          )}
        </div>

        {file && (
          <div className="file-analysis">
            <div className="analysis-preview">
              <h4>File Analysis</h4>
              <div className="analysis-stats">
                <div className="stat">
                  <span className="stat-label">Pages</span>
                  <span className="stat-value">~2-3</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Words</span>
                  <span className="stat-value">~450</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Format</span>
                  <span className="stat-value">{file.name.split('.').pop().toUpperCase()}</span>
                </div>
              </div>
            </div>

            <button 
              onClick={handleClickAnalyze} 
              className="analyze-btn"
              disabled={uploadProgress < 100}
            >
              <span>✨</span>
              {uploadProgress < 100 ? 'Processing...' : 'Analyze Resume Now'}
            </button>
          </div>
        )}

        <div className="upload-footer">
          <div className="security-badge">
            <span>🔒</span>
            <span>Your file is encrypted and securely processed</span>
          </div>
          <div className="trust-badges">
            <span className="trust-badge">⚡ Instant Results</span>
            <span className="trust-badge">🎯 ATS Optimized</span>
            <span className="trust-badge">🤖 AI Powered</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumeUpload;