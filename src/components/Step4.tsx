import React from 'react';
import type { FormData } from '../types';
import FileUpload from './FileUpload';

interface Step4Props {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  onLightboxOpen: (src: string, type: 'image' | 'video' | 'pdf') => void;
}

const Step4: React.FC<Step4Props> = ({ formData, setFormData, onLightboxOpen }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleIdFile = (fileList: FileList | null) => {
    const file = fileList?.[0];
    if (!file) return;
    if (formData.idDoc) URL.revokeObjectURL(formData.idDoc.url);
    setFormData(prev => ({
      ...prev,
      idDoc: { file, url: URL.createObjectURL(file) }
    }));
  };

  const handleRemoveId = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (formData.idDoc) URL.revokeObjectURL(formData.idDoc.url);
    setFormData(prev => ({ ...prev, idDoc: null }));
  };

  return (
    <div className="step-wrapper">
      <div className="step-header">
        <h2>Owner Details</h2>
        <p>Who is managing this location?</p>
      </div>
      <div className="form-grid">
        <div className="form-group">
          <label>Owner / Manager Name </label>
          <input 
            type="text" 
            name="ownerName"
            className="form-control" 
            placeholder="Full name" 
            value={formData.ownerName} 
            onChange={handleChange} 
          />
          <input 
            type="text" 
            name="designation"
            className="form-control" 
            placeholder="Designation (Owner, Manager…)" 
            style={{ marginTop: '6px' }} 
            value={formData.designation}
            onChange={handleChange}
          />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Phone Number </label>
            <input
              type="tel"
              name="phone"
              className="form-control"
              placeholder="+91 98765 43210"
              inputMode="numeric"
              value={formData.phone}
              onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value.replace(/[^0-9+\-\s]/g, '') }))}
            />
          </div>
          <div className="form-group">
            <label>Alternate Phone (Optional)</label>
            <input
              type="tel"
              name="altPhone"
              className="form-control"
              placeholder="+91 …"
              inputMode="numeric"
              value={formData.altPhone}
              onChange={e => setFormData(prev => ({ ...prev, altPhone: e.target.value.replace(/[^0-9+\-\s]/g, '') }))}
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Business Email </label>
            <input 
              type="email" 
              name="email"
              className="form-control" 
              placeholder="hello@yourbusiness.com" 
              value={formData.email} 
              onChange={handleChange} 
            />
          </div>
          <div className="form-group">
            <label>Website (Optional)</label>
            <input 
              type="url" 
              name="website"
              className="form-control" 
              placeholder="www..." 
              value={formData.website}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="form-group">
          <label>Government ID</label>
          {!formData.idDoc ? (
            <FileUpload 
              onFileSelect={handleIdFile} 
              accept=".jpeg,.jpg,.png,.pdf" 
              hint="Max. File Size: 15MB (JPEG, PNG, PDF)" 
            />
          ) : (
            <div
              className="doc-preview-card"
              onClick={() =>
                onLightboxOpen(
                  formData.idDoc!.url,
                  formData.idDoc!.file.type === 'application/pdf' ? 'pdf' : 'image'
                )
              }
            >
              <div className="doc-preview-icon">
                {formData.idDoc.file.type.startsWith('image/') ? (
                  <img src={formData.idDoc.url} alt="ID" className="doc-img-thumb" />
                ) : (
                  <>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-dk)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                    </svg>
                    <span className="pdf-badge">PDF</span>
                  </>
                )}
              </div>
              <span className="doc-preview-name">{formData.idDoc.file.name}</span>
              <button className="doc-remove-btn" onClick={handleRemoveId}>✕</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Step4;
