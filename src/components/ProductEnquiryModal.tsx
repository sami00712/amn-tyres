'use client';

import { useState } from "react";

interface Product {
  id: string | number;
  name: string;
  description?: string;
  brand?: string;
  inStock?: boolean;
  badge?: string;
  image?: string;
}

interface ProductEnquiryModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductEnquiryModal({
  product,
  isOpen,
  onClose,
}: ProductEnquiryModalProps) {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    location: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen || !product) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.fullName || !form.phone || !form.location) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  const handleClose = () => {
    setForm({ fullName: "", phone: "", email: "", location: "", notes: "" });
    setSubmitted(false);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      backgroundColor: 'rgba(0,0,0,0.6)', padding: '16px'
    }}>
      <div style={{
        position: 'relative', width: '100%', maxWidth: '672px',
        backgroundColor: '#fff', borderRadius: '8px',
        overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>

        {/* Header */}
        <div style={{
          backgroundColor: '#F3F4F6', padding: '16px 24px',
          borderBottom: '1px solid #E5E7EB',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between'
        }}>
          <div>
            <p style={{
              fontSize: '12px', fontWeight: 700, letterSpacing: '1.4px',
              color: '#FE5203', textTransform: 'uppercase', margin: '0 0 4px 0'
            }}>
              Product Inquiry
            </p>
            <h2 style={{
              fontSize: '24px', fontWeight: 800, color: '#111827',
              textTransform: 'uppercase', letterSpacing: '0.5px', margin: 0
            }}>
              Send an Enquiry
            </h2>
          </div>
          <button
            onClick={handleClose}
            style={{
              width: '36px', height: '36px', backgroundColor: '#FE5203',
              border: 'none', color: '#fff', borderRadius: '4px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '20px', fontWeight: 700, cursor: 'pointer',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#E04400'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#FE5203'}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {/* Product Info */}
        <div style={{
          backgroundColor: '#F9FAFB', padding: '16px 24px',
          display: 'flex', alignItems: 'center', gap: '16px',
          borderBottom: '1px solid #E5E7EB'
        }}>
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '4px' }}
            />
          ) : (
            <div style={{
              width: '64px', height: '64px', backgroundColor: '#E5E7EB',
              borderRadius: '4px', display: 'flex', alignItems: 'center',
              justifyContent: 'center', color: '#9CA3AF', fontSize: '24px'
            }}>
              🛞
            </div>
          )}
          <div>
            {product.badge && (
              <span style={{
                display: 'inline-block', backgroundColor: '#FE5203', color: '#fff',
                fontSize: '12px', fontWeight: 700, padding: '2px 8px',
                borderRadius: '4px', marginBottom: '4px',
                textTransform: 'uppercase', letterSpacing: '0.5px'
              }}>
                {product.badge}
              </span>
            )}
            <h3 style={{
              fontWeight: 800, color: '#111827', fontSize: '18px',
              lineHeight: '1.2', margin: '4px 0 2px 0'
            }}>
              {product.name}
            </h3>
            <p style={{ fontSize: '14px', color: '#6B7280', margin: 0 }}>
              {product.description && (
                <span>{product.description} · </span>
              )}
              {product.inStock !== false && (
                <span>In stock </span>
              )}
              {product.brand && (
                <span style={{ fontWeight: 700, color: '#FE5203', textTransform: 'uppercase' }}>
                  {product.brand}
                </span>
              )}
            </p>
          </div>
        </div>

        {submitted ? (
          <div style={{ padding: '48px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
            <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#111827', marginBottom: '8px' }}>
              Enquiry Submitted!
            </h3>
            <p style={{ color: '#6B7280', marginBottom: '24px' }}>
              We&apos;ll get back to you shortly regarding{' '}
              <strong>{product.name}</strong>.
            </p>
            <button
              onClick={handleClose}
              style={{
                backgroundColor: '#FE5203', color: '#fff', border: 'none',
                fontWeight: 700, padding: '12px 32px', borderRadius: '4px',
                cursor: 'pointer', textTransform: 'uppercase',
                letterSpacing: '1px', transition: 'background-color 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#E04400'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#FE5203'}
            >
              Close
            </button>
          </div>
        ) : (
          <>
            {/* Form */}
            <div style={{ padding: '24px' }}>
              <div style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'
              }}>
                {/* Full Name */}
                <div>
                  <label style={{
                    display: 'block', fontSize: '12px', fontWeight: 700,
                    letterSpacing: '1.4px', color: '#FE5203',
                    textTransform: 'uppercase', marginBottom: '4px'
                  }}>
                    Full Name <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    style={{
                      width: '100%', border: 'none', borderBottom: '1px solid #D1D5DB',
                      outline: 'none', padding: '8px 0', color: '#374151',
                      backgroundColor: 'transparent', fontSize: '14px'
                    }}
                    onFocus={e => e.currentTarget.style.borderBottomColor = '#FE5203'}
                    onBlur={e => e.currentTarget.style.borderBottomColor = '#D1D5DB'}
                  />
                </div>
                {/* Phone */}
                <div>
                  <label style={{
                    display: 'block', fontSize: '12px', fontWeight: 700,
                    letterSpacing: '1.4px', color: '#FE5203',
                    textTransform: 'uppercase', marginBottom: '4px'
                  }}>
                    Phone Number <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+420 3XX XXXXXXX"
                    style={{
                      width: '100%', border: 'none', borderBottom: '1px solid #D1D5DB',
                      outline: 'none', padding: '8px 0', color: '#374151',
                      backgroundColor: 'transparent', fontSize: '14px'
                    }}
                    onFocus={e => e.currentTarget.style.borderBottomColor = '#FE5203'}
                    onBlur={e => e.currentTarget.style.borderBottomColor = '#D1D5DB'}
                  />
                </div>
                {/* Email */}
                <div>
                  <label style={{
                    display: 'block', fontSize: '12px', fontWeight: 700,
                    letterSpacing: '1.4px', color: '#FE5203',
                    textTransform: 'uppercase', marginBottom: '4px'
                  }}>
                    Email Address{' '}
                    <span style={{ color: '#9CA3AF', fontWeight: 400, textTransform: 'none' }}>
                      (Optional)
                    </span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    style={{
                      width: '100%', border: 'none', borderBottom: '1px solid #D1D5DB',
                      outline: 'none', padding: '8px 0', color: '#374151',
                      backgroundColor: 'transparent', fontSize: '14px'
                    }}
                    onFocus={e => e.currentTarget.style.borderBottomColor = '#FE5203'}
                    onBlur={e => e.currentTarget.style.borderBottomColor = '#D1D5DB'}
                  />
                </div>
                {/* Location */}
                <div>
                  <label style={{
                    display: 'block', fontSize: '12px', fontWeight: 700,
                    letterSpacing: '1.4px', color: '#FE5203',
                    textTransform: 'uppercase', marginBottom: '4px'
                  }}>
                    Location <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="e.g. Czech Republic"
                    style={{
                      width: '100%', border: 'none', borderBottom: '1px solid #D1D5DB',
                      outline: 'none', padding: '8px 0', color: '#374151',
                      backgroundColor: 'transparent', fontSize: '14px'
                    }}
                    onFocus={e => e.currentTarget.style.borderBottomColor = '#FE5203'}
                    onBlur={e => e.currentTarget.style.borderBottomColor = '#D1D5DB'}
                  />
                </div>
              </div>

              {/* Additional Notes */}
              <div style={{ marginTop: '20px' }}>
                <label style={{
                  display: 'block', fontSize: '12px', fontWeight: 700,
                  letterSpacing: '1.4px', color: '#FE5203',
                  textTransform: 'uppercase', marginBottom: '4px'
                }}>
                  Additional Notes{' '}
                  <span style={{ color: '#9CA3AF', fontWeight: 400, textTransform: 'none' }}>
                    (Optional)
                  </span>
                </label>
                <div style={{
                  border: '1px solid #D1D5DB', borderRadius: '4px',
                  position: 'relative', transition: 'border-color 0.2s'
                }}
                  onFocusCapture={e => e.currentTarget.style.borderColor = '#FE5203'}
                  onBlurCapture={e => e.currentTarget.style.borderColor = '#D1D5DB'}
                >
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    maxLength={300}
                    rows={4}
                    placeholder="e.g. Specific fitment requirements, vehicle details, urgency, budget range..."
                    style={{
                      width: '100%', padding: '12px', color: '#374151',
                      backgroundColor: 'transparent', outline: 'none',
                      resize: 'none', border: 'none', fontSize: '14px'
                    }}
                  />
                  <span style={{
                    position: 'absolute', bottom: '8px', right: '12px',
                    fontSize: '12px', color: '#9CA3AF'
                  }}>
                    {form.notes.length} / 300
                  </span>
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div style={{ padding: '0 24px 24px' }}>
              <button
                onClick={handleSubmit}
                disabled={loading || !form.fullName || !form.phone || !form.location}
                style={{
                  width: '100%', backgroundColor: loading || !form.fullName || !form.phone || !form.location ? '#FBB88B' : '#FE5203',
                  border: 'none', color: '#fff', fontWeight: 800,
                  textTransform: 'uppercase', letterSpacing: '1.4px',
                  padding: '16px', borderRadius: '4px', cursor: loading || !form.fullName || !form.phone || !form.location ? 'not-allowed' : 'pointer',
                  fontSize: '14px', transition: 'background-color 0.2s'
                }}
                onMouseEnter={e => {
                  if (!loading && form.fullName && form.phone && form.location)
                    e.currentTarget.style.backgroundColor = '#E04400';
                }}
                onMouseLeave={e => {
                  if (!loading && form.fullName && form.phone && form.location)
                    e.currentTarget.style.backgroundColor = '#FE5203';
                }}
              >
                {loading ? "Submitting..." : "Submit Enquiry →"}
              </button>
              <div style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '12px'
              }}>
                <button style={{
                  border: '1px solid #111827', color: '#111827',
                  backgroundColor: 'transparent', fontWeight: 700,
                  textTransform: 'uppercase', letterSpacing: '0.5px',
                  padding: '12px', borderRadius: '4px', cursor: 'pointer',
                  fontSize: '14px', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', gap: '8px', transition: 'background-color 0.2s'
                }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#F9FAFB'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <span>📞</span> Call Us Instead
                </button>
                <button style={{
                  border: '1px solid #111827', color: '#111827',
                  backgroundColor: 'transparent', fontWeight: 700,
                  textTransform: 'uppercase', letterSpacing: '0.5px',
                  padding: '12px', borderRadius: '4px', cursor: 'pointer',
                  fontSize: '14px', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', gap: '8px', transition: 'background-color 0.2s'
                }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#F9FAFB'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <span>💬</span> WhatsApp
                </button>
              </div>
              <p style={{
                textAlign: 'center', fontSize: '12px', color: '#9CA3AF', marginTop: '12px', marginBottom: 0
              }}>
                Your details are never shared. We&apos;ll only use this to respond to your enquiry.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
