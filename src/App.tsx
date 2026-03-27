import { useState, useEffect } from 'react';
import './App.css';
import { type FormData, initialFormData } from './types';

// Components
import Step1 from './components/Step1';
import Step2 from './components/Step2';
import Step3 from './components/Step3';
import Step4 from './components/Step4';
import Step5 from './components/Step5';
import Step6 from './components/Step6';
import Lightbox from './components/Lightbox';

// Assets
import spaImg from './assets/spa.jpg';
import saloonImg from './assets/saloon.jpg';
import beautyImg from './assets/beauty parlor.jpg';
import massageImg from './assets/massage.jpg';
import meditationImg from './assets/meditation.jpg';
import otherImg from './assets/other.jpg';

const TOTAL_STEPS = 6;

const illustrationMap: Record<string, string> = {
  Spa: spaImg,
  Salon: saloonImg,
  'Beauty Parlour': beautyImg,
  Massage: massageImg,
  Meditation: meditationImg,
  Other: otherImg,
};

function App() {
  const [submitted, setSubmitted] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [lightbox, setLightbox] = useState<{ 
    src: string; 
    type: 'image' | 'video' | 'pdf'; 
    index?: number;
    source: 'photos' | 'videos' | 'idDoc';
  } | null>(null);

  // Cleanup Object URLs
  useEffect(() => {
    return () => {
      if (formData.idDoc) URL.revokeObjectURL(formData.idDoc.url);
      formData.photos.forEach(p => URL.revokeObjectURL(p.url));
      formData.videos.forEach(v => URL.revokeObjectURL(v.url));
    };
  }, []);

  const canProceed = (): boolean => {
    switch (currentStep) {
      case 1: return !!formData.destType;
      case 2: return true;
      case 3: return (
        formData.destName.trim() !== '' && 
        formData.priceFrom.trim() !== '' && 
        formData.priceTo.trim() !== ''
      );
      case 4: return (
        formData.ownerName.trim() !== '' && 
        formData.phone.trim() !== '' && 
        formData.email.trim() !== '' && 
        !!formData.idDoc
      );
      case 5: return formData.photos.length > 0;
      case 6: return true;
      default: return true;
    }
  };

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) setCurrentStep((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep((prev) => prev - 1);
  };

  const handleLightboxOpen = (src: string, type: 'image' | 'video' | 'pdf', index?: number, source: 'photos' | 'videos' | 'idDoc' = 'photos') => {
    setLightbox({ src, type, index, source });
  };

  const handleLightboxNavigate = (newIdx: number) => {
    if (!lightbox || lightbox.index === undefined) return;
    const files = lightbox.source === 'photos' ? formData.photos : formData.videos;
    if (newIdx < 0 || newIdx >= files.length) return;
    setLightbox({ ...lightbox, src: files[newIdx].url, index: newIdx });
  };

  const handleLightboxDelete = (idx: number) => {
    if (!lightbox) return;
    const source = lightbox.source;
    
    setFormData(prev => {
      const files = source === 'photos' ? prev.photos : prev.videos;
      URL.revokeObjectURL(files[idx].url);
      const filtered = files.filter((_, i) => i !== idx);
      
      return {
        ...prev,
        [source]: filtered
      };
    });

    // Close lightbox if no more files, or navigate
    const filesAfter = (source === 'photos' ? formData.photos : formData.videos).filter((_, i) => i !== idx);
    if (filesAfter.length === 0) {
      setLightbox(null);
    } else {
      const nextIdx = Math.min(idx, filesAfter.length - 1);
      setLightbox({ ...lightbox, src: filesAfter[nextIdx].url, index: nextIdx });
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1: return <Step1 formData={formData} setFormData={setFormData} />;
      case 2: return <Step2 formData={formData} setFormData={setFormData} />;
      case 3: return <Step3 formData={formData} setFormData={setFormData} />;
      case 4: return <Step4 formData={formData} setFormData={setFormData} onLightboxOpen={(src, type) => handleLightboxOpen(src, type, undefined, 'idDoc')} />;
      case 5: return <Step5 formData={formData} setFormData={setFormData} onLightboxOpen={(src, type, idx) => handleLightboxOpen(src, type, idx, type === 'image' ? 'photos' : 'videos')} />;
      case 6: return <Step6 formData={formData} setFormData={setFormData} />;
      default: return null;
    }
  };

  return (
    <>
      <div className="page">
        {/* Background Shapes */}
        <div className="bg-shapes">
          {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className={`shape shape-${i}`}></div>)}
        </div>

        {/* Navbar */}
        <nav className="navbar">
          <span className="logo">
            <span className="logo-r">R</span><span className="logo-are">A</span><span className="logo-r">RE</span>
          </span>
        </nav>

        {/* Main content */}
        <div className="content">
          <div className="left-col">
            <div className="hero-text">
              <h1>Register Your<br />Destination</h1>
              <p>Share your wellness sanctuary with guests seeking rest and renewal.</p>
            </div>
            <div className="vector-box">
              <img
                src={illustrationMap[formData.destType] ?? spaImg}
                alt={formData.destType || 'Wellness Illustration'}
                key={formData.destType}
                className="vector-img"
              />
              <p className="trusted-text">
                <span className="dot-bold">•</span>&nbsp;Trusted by wellness providers across&nbsp;<span className="font-h">India</span>
              </p>
            </div>
          </div>

          <div className="form-card">
            {submitted ? (
              <div className="success-screen">
                <div className="success-icon">
                  <svg width="68" height="68" viewBox="0 0 68 68" fill="none">
                    <circle cx="34" cy="34" r="34" fill="#fff5f3" />
                    <circle cx="34" cy="34" r="26" fill="#f0e0dc" />
                    <polyline points="22,35 30,43 46,25" stroke="var(--accent-dk)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </div>
                <h2 className="success-title">You're all set!</h2>
                <p className="success-sub">Your listing has been submitted successfully.</p>
                
                <div className="success-msg">
                  <div className="success-msg-icon">🕐</div>
                  <div className="success-msg-text">
                    Our team will review your sanctuary and respond within <strong>24–48 hours</strong>.
                  </div>
                </div>

                <div className="success-body">
                   <div className="success-steps">
                    <p className="success-steps-title">What happens next?</p>
                    <div className="success-step">
                      <span className="ss-num">1</span>
                      <span>We verify your submitted details</span>
                    </div>
                    <div className="success-step">
                      <span className="ss-num">2</span>
                      <span>Your listing profile goes live</span>
                    </div>
                    <div className="success-step">
                      <span className="ss-num">3</span>
                      <span>Guests start discovering you</span>
                    </div>
                  </div>

                  <div className="success-contact">
                    <p className="success-contact-title">Need help?</p>
                    <a href="mailto:support@rare.com" className="contact-link">support@rare.com</a>
                    <a href="tel:+919876543210" className="contact-link">+91 98765 43210</a>
                  </div>
                </div>

                <button
                  className="btn-submit btn-return"
                  onClick={() => {
                    setSubmitted(false);
                    setCurrentStep(1);
                    setFormData(initialFormData);
                  }}
                >
                  Return to Home
                </button>
              </div>
            ) : (
              <>
                {renderStepContent()}
                <div className="card-footer">
                  <div className="step-numbers">
                    {Array.from({ length: TOTAL_STEPS }).map((_, i) => {
                      const n = i + 1;
                      const state = n < currentStep ? 'done' : n === currentStep ? 'active' : 'upcoming';
                      return (
                        <div key={n} className="step-num-wrapper">
                          <div className={`step-num step-num--${state}`}>{n}</div>
                          {n < TOTAL_STEPS && (
                            <div className={`step-connector${n < currentStep ? ' filled' : ''}`} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <div className="controls">
                    <button className="btn-nav" onClick={handlePrev} disabled={currentStep === 1}>
                      <span>{'<'}</span> Previous
                    </button>
                    {currentStep < TOTAL_STEPS ? (
                      <button className="btn-nav btn-nav--primary" onClick={handleNext} disabled={!canProceed()}>
                        Next <span>{'>'}</span>
                      </button>
                    ) : (
                      <button className="btn-submit" onClick={() => setSubmitted(true)}>SUBMIT</button>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Lightbox */}
        {lightbox && (
          <Lightbox 
            src={lightbox.src}
            type={lightbox.type}
            index={lightbox.index}
            files={lightbox.source === 'photos' ? formData.photos : lightbox.source === 'videos' ? formData.videos : []}
            onClose={() => setLightbox(null)}
            onNavigate={handleLightboxNavigate}
            onDelete={handleLightboxDelete}
          />
        )}
      </div>
    </>
  );
}

export default App;
