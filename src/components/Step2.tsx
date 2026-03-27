import React, { useState } from 'react';
import type { FormData } from '../types';

interface Step2Props {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}

const ALL_AMENITIES = [
  'Parking Available', 'Air Conditioning', 'Private Treatment Rooms',
  'Shower / Bath Facilities', 'Free WiFi', 'Locker Room',
  'Couple Massage Room', 'Organic Products Used',
  'Female Therapists Available', 'Male Therapists Available',
];

const Step2: React.FC<Step2Props> = ({ formData, setFormData }) => {
  const [amenitySearch, setAmenitySearch] = useState('');

  const toggleService = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const toggleAmenity = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const filteredAmenities = ALL_AMENITIES.filter(
    (a) => !formData.amenities.includes(a) && a.toLowerCase().includes(amenitySearch.toLowerCase())
  );

  return (
    <div className="step-wrapper">
      <div className="step-header">
        <h2>Services &amp; Amenities</h2>
        <p>What does your sanctuary offer?</p>
      </div>
      <div className="form-grid">
        <div className="form-group" style={{ marginBottom: '16px' }}>
          <label>Services Offered</label>
          <div className="tags-container">
            {['Spa', 'Salon', 'Meditation', 'Massage', 'Therapy', 'Yoga'].map((service) => (
              <div
                key={service}
                className={`tag ${formData.services.includes(service) ? 'selected' : ''}`}
                onClick={() => toggleService(service)}
              >
                {service}
              </div>
            ))}
          </div>
        </div>

        <div className="amenity-selected-list">
          {formData.amenities.length === 0
            ? <span className="amenity-placeholder">Selected amenities will appear here</span>
            : formData.amenities.map((a) => (
              <div key={a} className="amenity-chip selected" onClick={() => toggleAmenity(a)}>
                <span>✓</span> {a} <span className="chip-remove">✕</span>
              </div>
            ))}
        </div>

        <input
          type="text"
          className="form-control amenity-search"
          placeholder="Search amenities (press Space or Enter to add)..."
          value={amenitySearch}
          onChange={e => setAmenitySearch(e.target.value)}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && amenitySearch.trim()) {
              e.preventDefault();
              const newItems = amenitySearch
                .split(/[\s,]+/)
                .map(s => s.trim())
                .filter(s => s.length > 0 && !formData.amenities.includes(s));
              if (newItems.length > 0) {
                setFormData(prev => ({ ...prev, amenities: [...prev.amenities, ...newItems] }));
              }
              setAmenitySearch('');
            }
          }}
        />

        {filteredAmenities.length > 0 && (
          <div className="amenity-list">
            {filteredAmenities.map((a) => (
              <label key={a} className="amenity-item">
                <input
                  type="checkbox"
                  className="amenity-checkbox"
                  checked={false}
                  onChange={() => toggleAmenity(a)}
                />
                <span>{a}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Step2;
