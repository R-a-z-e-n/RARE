import React from 'react';
import type { UploadedFile } from '../types';

interface LightboxProps {
  src: string;
  type: 'image' | 'video' | 'pdf';
  index?: number;
  files: UploadedFile[];
  onClose: () => void;
  onNavigate: (index: number) => void;
  onDelete: (index: number) => void;
}

const Lightbox: React.FC<LightboxProps> = ({
  src,
  type,
  index,
  files,
  onClose,
  onNavigate,
  onDelete
}) => {
  const isGallery = index !== undefined && files.length > 0;

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose}>✕</button>
      
      <div className="lightbox-photo-wrap" onClick={e => e.stopPropagation()}>
        {type === 'image' && (
          <img src={src} className="lightbox-media" alt="Preview" />
        )}
        
        {type === 'video' && (
          <video src={src} className="lightbox-media" controls autoPlay />
        )}

        {type === 'pdf' && (
          <iframe src={src} className="lightbox-media pdf-frame" title="PDF Preview" />
        )}

        {isGallery && files.length > 1 && (
          <>
            <button
              className="lightbox-nav lightbox-nav--prev"
              onClick={() => onNavigate(index! - 1)}
              disabled={index! <= 0}
            >‹</button>
            <button
              className="lightbox-nav lightbox-nav--next"
              onClick={() => onNavigate(index! + 1)}
              disabled={index! >= files.length - 1}
            >›</button>
          </>
        )}

        {isGallery && (
          <div className="lightbox-footer">
            <span className="lightbox-counter">{index! + 1} / {files.length}</span>
            <button className="lightbox-delete" onClick={() => onDelete(index!)}>🗑 Delete</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Lightbox;
