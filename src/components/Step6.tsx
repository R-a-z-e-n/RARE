import React from 'react';
import type { FormData } from '../types';
import locationIcon from '../assets/location.png';

interface Step6Props {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}

const Step6: React.FC<Step6Props> = ({ formData, setFormData }) => {
  const handleAddressChange = (index: number, value: string) => {
    setFormData(prev => {
      const newAddress = [...prev.addressLines];
      newAddress[index] = value;
      return { ...prev, addressLines: newAddress };
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="step-wrapper">
      <div className="step-header">
        <h2>Address & Location</h2>
        <p>Final details before submission.</p>
      </div>
      <div className="form-grid">
        <div className="form-group">
          <label>Address</label>
          <div className="form-grid" style={{ gap: '6px' }}>
            {formData.addressLines.map((line, i) => (
              <input
                key={i}
                type="text"
                className="form-control"
                placeholder={i === 0 ? "Flat, Building, Company" : i === 1 ? "Area, Street, Sector, Village" : "Landmark (e.g. near Apollo Hospital)"}
                value={line}
                onChange={e => handleAddressChange(i, e.target.value)}
              />
            ))}
            <div className="form-row">
              <input
                type="text"
                name="townCity"
                className="form-control"
                placeholder="Town / City"
                value={formData.townCity}
                onChange={handleChange}
              />
              <input
                type="text"
                name="pincode"
                className="form-control"
                placeholder="Pincode"
                inputMode="numeric"
                maxLength={6}
                value={formData.pincode}
                onChange={e => setFormData(prev => ({ ...prev, pincode: e.target.value.replace(/\D/g, '') }))}
              />
            </div>
            <select 
              name="state" 
              className="form-control" 
              value={formData.state}
              onChange={handleChange}
            >
              <option value="">Choose a State</option>
              {[
                'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
                'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
                'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
                'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
                'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
                'Andaman & Nicobar Islands', 'Chandigarh', 'Dadra & Nagar Haveli and Daman & Diu',
                'Delhi', 'Jammu & Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
              ].map(state => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
            <div className="form-group">
              <label>Location URL</label>
              <div className="input-with-icon">
                <img src={locationIcon} alt="Location Pin" className="input-icon" />
                <input 
                  type="url" 
                  name="locationUrl"
                  className="form-control has-icon" 
                  placeholder="https://maps.google.com/..." 
                  value={formData.locationUrl}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step6;
