import React from 'react';
import type { FormData } from '../types';
import FileUpload from './FileUpload';

import instaIcon from '../assets/insta icon.png';
import youtubeIcon from '../assets/youtube icon.png';

interface Step5Props {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  onLightboxOpen: (src: string, type: 'image' | 'video', index: number) => void;
}

const Step5: React.FC<Step5Props> = ({ formData, setFormData, onLightboxOpen }) => {
  const handlePhotoFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    const incoming = Array.from(fileList).map(f => ({ file: f, url: URL.createObjectURL(f) }));
    setFormData(prev => ({
      ...prev,
      photos: [...prev.photos, ...incoming].slice(0, 10)
    }));
  };

  const handleRemovePhoto = (index: number) => {
    setFormData(prev => {
      URL.revokeObjectURL(prev.photos[index].url);
      return {
        ...prev,
        photos: prev.photos.filter((_, i) => i !== index)
      };
    });
  };

  const handleVideoFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    const incoming = Array.from(fileList).map(f => ({ file: f, url: URL.createObjectURL(f) }));
    setFormData(prev => ({
      ...prev,
      videos: [...prev.videos, ...incoming].slice(0, 2)
    }));
  };

  const handleRemoveVideo = (index: number) => {
    setFormData(prev => {
      URL.revokeObjectURL(prev.videos[index].url);
      return {
        ...prev,
        videos: prev.videos.filter((_, i) => i !== index)
      };
    });
  };

  return (
    <div className="step-wrapper">
      <div className="step-header">
        <h2>Media Upload</h2>
        <p>Showcase your destination with beautiful photos.</p>
      </div>
      <div className="form-grid">
        <div className="form-group">
          <label>Destination Photos (Max 10)</label>
          {formData.photos.length === 0 ? (
            <FileUpload 
              onFileSelect={handlePhotoPhotoFiles => handlePhotoFiles(handlePhotoPhotoFiles)} 
              accept="image/*" 
              multiple 
              hint="Max. File Size: 15MB" 
            >
              <div className="upload-icon-wrapper">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-dk)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
              </div>
              <p className="upload-text">
                <span className="upload-link">Click to upload</span> or drag and drop
              </p>
              <p className="upload-hint">Max. File Size: 15MB</p>
            </FileUpload>
          ) : (
            <div className="media-grid">
              {formData.photos.map((photo, index) => (
                <div key={index} className="media-thumb" onClick={() => onLightboxOpen(photo.url, 'image', index)}>
                  <img src={photo.url} alt={photo.file.name} className="thumb-img" />
                  <button className="remove-btn-small" onClick={e => { e.stopPropagation(); handleRemovePhoto(index); }}>✕</button>
                </div>
              ))}
              {formData.photos.length < 10 && (
                <button className="media-upload-btn" onClick={() => {}}>
                  {/* FileUpload should be integrated here too for continuous upload */}
                  <span className="upload-icon">📸</span>
                  <span>Upload</span>
                </button>
              )}
            </div>
          )}
        </div>

        <div className="form-group">
          <label>Videos (Max 2)</label>
          {formData.videos.length === 0 ? (
            <FileUpload 
              onFileSelect={handleVideoFiles} 
              accept="video/*" 
              multiple 
              hint="Max. File Size: 50MB"
            >
              <div className="upload-icon-wrapper">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-dk)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="23 7 16 12 23 17 23 7"></polygon>
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                </svg>
              </div>
              <p className="upload-text">
                <span className="upload-link">Click to upload</span> or drag and drop
              </p>
              <p className="upload-hint">Max. File Size: 50MB</p>
            </FileUpload>
          ) : (
            <div className="media-grid">
              {formData.videos.map((video, index) => (
                <div key={index} className="media-thumb video" onClick={() => onLightboxOpen(video.url, 'video', index)}>
                  <video src={video.url} className="thumb-img" />
                  <div className="play-icon">▶</div>
                  <button className="remove-btn-small" onClick={e => { e.stopPropagation(); handleRemoveVideo(index); }}>✕</button>
                </div>
              ))}
              {formData.videos.length < 2 && (
                <button className="media-upload-btn">
                  <span className="upload-icon">🎥</span>
                  <span>Upload</span>
                </button>
              )}
            </div>
          )}
        </div>

        <div className="form-group">
          <label>Social Media Links</label>
          <div className="social-links-card">
            <div className="input-with-icon">
              <img src={instaIcon} alt="Instagram" className="input-icon insta-icon" />
              <input 
                type="url" 
                className="form-control has-icon" 
                placeholder="https://instagram.com/..." 
                value={formData.instaUrl}
                onChange={e => setFormData(prev => ({ ...prev, instaUrl: e.target.value }))}
              />
            </div>
            <div className="input-with-icon">
              <img src={youtubeIcon} alt="YouTube" className="input-icon youtube-icon" />
              <input 
                type="url" 
                className="form-control has-icon" 
                placeholder="https://youtube.com/..." 
                value={formData.youtubeUrl}
                onChange={e => setFormData(prev => ({ ...prev, youtubeUrl: e.target.value }))}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step5;
