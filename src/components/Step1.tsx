import React from 'react';
import type { FormData } from '../types';

interface Step1Props {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}

const Step1: React.FC<Step1Props> = ({ formData, setFormData }) => {
  return (
    <div className="step-wrapper">
      <div className="step-header">
        <h2>Destination Type</h2>
        <p>What kind of sanctuary are you registering?</p>
      </div>
      <div className="radio-grid">
        {['Spa', 'Salon', 'Beauty Parlour', 'Massage', 'Meditation', 'Other'].map((type) => (
          <label key={type} className={`radio-card ${formData.destType === type ? 'selected' : ''}`}>
            <input
              type="radio"
              name="destType"
              value={type}
              checked={formData.destType === type}
              onChange={(e) => setFormData(prev => ({ ...prev, destType: e.target.value }))}
            />
            <span>{type}</span>
          </label>
        ))}
      </div>
      {formData.destType === 'Other' && (
        <div className="form-group" style={{ marginTop: '16px' }}>
          <label>Please specify *</label>
          <input 
            type="text" 
            className="form-control" 
            placeholder="Type your sanctuary kind..." 
            autoFocus 
          />
        </div>
      )}
    </div>
  );
};

export default Step1;
