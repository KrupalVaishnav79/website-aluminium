import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  Mail,
  MapPin,
  Phone,
  Recycle,
  Truck,
} from 'lucide-react';
import { SCRAP_GRADES } from '../data/recyclingData';

export default function ContactPage() {
  const location = useLocation();
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    company: '',
    contactName: '',
    phone: '',
    city: '',
    scrapType: `${SCRAP_GRADES[0].name} (${SCRAP_GRADES[0].code})`,
    weightKg: '5000',
    notes: '',
  });

  useEffect(() => {
    if (location.state?.gradeName || location.state?.weightKg) {
      setFormState((prev) => ({
        ...prev,
        scrapType: location.state.gradeName || prev.scrapType,
        weightKg: location.state.weightKg ? String(location.state.weightKg) : prev.weightKg,
      }));
      setSubmitted(false);
    }
  }, [location.state]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-enter">
      <section className="section">
        <div className="container">
          <div className="metal-panel simulator-panel">
            <div className="contact-grid">
              <div>
                <span className="eyebrow">Partner With Us</span>
                <h1 className="section-title" style={{ marginTop: '0.6rem', marginBottom: '1rem' }}>
                  Schedule a Material Pickup or Request Alloy Supply
                </h1>
                <p style={{ marginBottom: '1.75rem' }}>
                  Share your approximate aluminium grade, tonnage, and plant location. Our logistics
                  desk confirms pickup slots and live LME-linked pricing within 2 business hours.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <Truck size={20} />
                    <span>Dedicated Hydraulic &amp; Open-Body Fleet (1 MT – 30 MT)</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <Factory size={20} />
                    <span>Direct Mill &amp; Die-Caster Supply Contracts</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <Recycle size={20} />
                    <span>GST-Compliant Invoicing &amp; EPR Recycling Certificates</span>
                  </div>
                </div>

                <div
                  style={{
                    marginTop: '2rem',
                    paddingTop: '1.5rem',
                    borderTop: '1px solid rgba(10,13,16,0.12)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.65rem',
                    fontSize: '0.92rem',
                    fontWeight: 600,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <MapPin size={17} />
                    <span>Industrial Recycling Hub, Gujarat, India</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Phone size={17} />
                    <span>+91 98765 43210</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Mail size={17} />
                    <span>trade@nectarsolutionsllp.com</span>
                  </div>
                </div>
              </div>

              <div>
                {submitted ? (
                  <div
                    style={{
                      padding: '2.25rem',
                      borderRadius: '18px',
                      background: 'rgba(255,255,255,0.9)',
                      border: '1px solid rgba(10,13,16,0.2)',
                      textAlign: 'center',
                    }}
                  >
                    <CheckCircle2
                      size={44}
                      color="#047857"
                      style={{ marginInline: 'auto', marginBottom: '0.85rem' }}
                    />
                    <h2 style={{ fontSize: '1.45rem', marginBottom: '0.5rem' }}>
                      Pickup Request Logged
                    </h2>
                    <p style={{ marginBottom: '1.25rem' }}>
                      Thank you, <strong>{formState.contactName || 'Partner'}</strong>. Our
                      procurement team at <strong>NECTAR SOLUTIONS LLP</strong> has received your
                      request for{' '}
                      <strong>
                        {Number(formState.weightKg).toLocaleString('en-IN')} kg
                      </strong>{' '}
                      of <strong>{formState.scrapType}</strong>.
                    </p>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setSubmitted(false)}
                    >
                      Submit Another Batch
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="form-grid">
                    <div className="form-grid-2">
                      <div>
                        <label htmlFor="company" className="field-label">
                          Company / Factory Name
                        </label>
                        <input
                          id="company"
                          type="text"
                          required
                          className="field-input"
                          placeholder="e.g. Apex Extrusions Pvt Ltd"
                          value={formState.company}
                          onChange={(e) =>
                            setFormState({ ...formState, company: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <label htmlFor="contactName" className="field-label">
                          Your Name
                        </label>
                        <input
                          id="contactName"
                          type="text"
                          required
                          className="field-input"
                          placeholder="Full name"
                          value={formState.contactName}
                          onChange={(e) =>
                            setFormState({ ...formState, contactName: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="form-grid-2">
                      <div>
                        <label htmlFor="phone" className="field-label">
                          Phone / WhatsApp
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          className="field-input"
                          placeholder="+91 98XXX XXXXX"
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState({ ...formState, phone: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <label htmlFor="city" className="field-label">
                          Pickup City / GIDC
                        </label>
                        <input
                          id="city"
                          type="text"
                          required
                          className="field-input"
                          placeholder="e.g. Ahmedabad, Vadodara, Rajkot"
                          value={formState.city}
                          onChange={(e) =>
                            setFormState({ ...formState, city: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="form-grid-2">
                      <div>
                        <label htmlFor="scrapType" className="field-label">
                          Aluminium Grade
                        </label>
                        <select
                          id="scrapType"
                          className="field-input"
                          value={formState.scrapType}
                          onChange={(e) =>
                            setFormState({ ...formState, scrapType: e.target.value })
                          }
                        >
                          {SCRAP_GRADES.map((g) => (
                            <option key={g.id} value={`${g.name} (${g.code})`}>
                              {g.name} ({g.code})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="weightKg" className="field-label">
                          Estimated Weight (kg)
                        </label>
                        <input
                          id="weightKg"
                          type="number"
                          min={100}
                          required
                          className="field-input"
                          value={formState.weightKg}
                          onChange={(e) =>
                            setFormState({ ...formState, weightKg: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="notes" className="field-label">
                        Additional Notes (Optional)
                      </label>
                      <textarea
                        id="notes"
                        rows={3}
                        className="field-input"
                        placeholder="Mention baled/loose condition, loading crane availability, or alloy requirement..."
                        value={formState.notes}
                        onChange={(e) =>
                          setFormState({ ...formState, notes: e.target.value })
                        }
                      />
                    </div>

                    <button type="submit" id="submit-pickup-btn" className="btn btn-primary">
                      Request Live Rate &amp; Pickup Slot
                      <ArrowRight size={17} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
