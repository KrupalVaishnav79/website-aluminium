import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Recycle,
  ShieldCheck,
} from 'lucide-react';
import { SCRAP_GRADES } from '../data/recyclingData';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    company: '',
    contactName: '',
    phone: '',
    city: '',
    materialType: `${SCRAP_GRADES[0].name} (${SCRAP_GRADES[0].code})`,
    notes: '',
  });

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
                <span className="eyebrow">Contact Us</span>
                <h1 className="section-title" style={{ marginTop: '0.6rem', marginBottom: '1rem' }}>
                  Connect With NECTAR SOLUTIONS LLP
                </h1>
                <p style={{ marginBottom: '1.75rem' }}>
                  Reach out to our team for industrial aluminium recycling partnerships, alloy
                  ingot supply, or business inquiries.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <Factory size={20} />
                    <span>Direct Mill &amp; Die-Caster Supply Contracts</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <ShieldCheck size={20} />
                    <span>OES Spectro-Certified ADC12, LM6 &amp; 6063 Alloys</span>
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
                    gap: '0.75rem',
                    fontSize: '0.94rem',
                    fontWeight: 600,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <MapPin size={17} />
                    <span>Industrial Recycling Hub, Gujarat, India</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Phone size={17} />
                    <a href="tel:+919904708976">+91 99047 08976</a>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Mail size={17} />
                    <span>trade@nectarsolutionsllp.com</span>
                  </div>
                </div>

                <a
                  href="https://wa.me/919904708976?text=Hello%20NECTAR%20SOLUTIONS%20LLP%2C%20I%20would%20like%20to%20connect."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ marginTop: '1.5rem' }}
                >
                  <MessageCircle size={18} />
                  Message on WhatsApp
                </a>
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
                      Inquiry Received
                    </h2>
                    <p style={{ marginBottom: '1.25rem' }}>
                      Thank you, <strong>{formState.contactName || 'Partner'}</strong>. Our team at{' '}
                      <strong>NECTAR SOLUTIONS LLP</strong> will get back to you shortly regarding{' '}
                      <strong>{formState.materialType}</strong>.
                    </p>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setSubmitted(false)}
                    >
                      Send Another Message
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
                          placeholder="+91 99XXX XXXXX"
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState({ ...formState, phone: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <label htmlFor="city" className="field-label">
                          City / Industrial Area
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

                    <div>
                      <label htmlFor="materialType" className="field-label">
                        Aluminium Grade / Inquiry Type
                      </label>
                      <select
                        id="materialType"
                        className="field-input"
                        value={formState.materialType}
                        onChange={(e) =>
                          setFormState({ ...formState, materialType: e.target.value })
                        }
                      >
                        {SCRAP_GRADES.map((g) => (
                          <option key={g.id} value={`${g.name} (${g.code})`}>
                            {g.name} ({g.code})
                          </option>
                        ))}
                        <option value="Certified Alloy Ingots / Billets Supply">
                          Certified Alloy Ingots / Billets Supply
                        </option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="notes" className="field-label">
                        Message (Optional)
                      </label>
                      <textarea
                        id="notes"
                        rows={4}
                        className="field-input"
                        placeholder="Share your requirements or questions..."
                        value={formState.notes}
                        onChange={(e) =>
                          setFormState({ ...formState, notes: e.target.value })
                        }
                      />
                    </div>

                    <button type="submit" id="submit-inquiry-btn" className="btn btn-primary">
                      Send Inquiry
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
