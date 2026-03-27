import React from 'react';
import type { FormData } from '../types';

interface Step3Props {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}

const Step3: React.FC<Step3Props> = ({ formData, setFormData }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="step-wrapper">
      <div className="step-header">
        <h2>Destination Details</h2>
        <p>Tell us more about your space.</p>
      </div>
      <div className="form-grid">
        <div className="form-group">
          <label>Destination Name </label>
          <input 
            type="text" 
            name="destName"
            className="form-control" 
            placeholder="e.g. Lotus Sanctuary" 
            value={formData.destName} 
            onChange={handleChange} 
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea 
            name="description"
            className="form-control" 
            rows={4} 
            placeholder="Describe your atmosphere..."
            value={formData.description}
            onChange={handleChange}
          ></textarea>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Price Range (From) </label>
            <input 
              type="number" 
              name="priceFrom"
              className="form-control" 
              placeholder="500" 
              value={formData.priceFrom} 
              onChange={handleChange} 
            />
          </div>
          <div className="form-group">
            <label>Price Range (To) </label>
            <input 
              type="number" 
              name="priceTo"
              className="form-control" 
              placeholder="5000" 
              value={formData.priceTo} 
              onChange={handleChange} 
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Year Est. (Optional)</label>
            <input 
              type="number" 
              name="yearEst"
              className="form-control" 
              placeholder="YYYY" 
              value={formData.yearEst}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Capacity (Optional)</label>
            <input 
              type="number" 
              name="capacity"
              className="form-control" 
              placeholder="Max guests" 
              value={formData.capacity}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step3;
