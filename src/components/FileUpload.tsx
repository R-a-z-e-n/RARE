import React from 'react';

interface FileUploadProps {
  onFileSelect: (files: FileList | null) => void;
  accept?: string;
  multiple?: boolean;
  maxSizeMB?: number;
  hint?: string;
  children?: React.ReactNode;
}

const FileUpload: React.FC<FileUploadProps> = ({ 
  onFileSelect, 
  accept, 
  multiple = false, 
  hint,
  children 
}) => {
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    onFileSelect(e.dataTransfer.files);
  };

  return (
    <div 
      className="upload-area" 
      onClick={() => inputRef.current?.click()} 
      onDrop={handleDrop} 
      onDragOver={e => e.preventDefault()}
    >
      <input 
        ref={inputRef} 
        type="file" 
        accept={accept} 
        multiple={multiple} 
        style={{ display: 'none' }} 
        onChange={e => onFileSelect(e.target.files)} 
      />
      {children || (
        <>
          <div className="upload-icon-wrapper">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-dk)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
          </div>
          <p className="upload-text">
            <span className="upload-link">Click to upload</span> or drag and drop
          </p>
          {hint && <p className="upload-hint">{hint}</p>}
        </>
      )}
    </div>
  );
};

export default FileUpload;
