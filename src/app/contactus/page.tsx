'use client';
import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function ContactPage() {
  const [inquiryType, setInquiryType] = useState('General Inquiry');
  const [formData, setFormData] = useState({
    fullName: '', phoneNumber: '', email: '', company: '', message: ''
  });

  const inquiryTypes = ['General Inquiry', 'Product Question', 'Bulk Order', 'Complaint', 'Partnership', 'Careers'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message. We will get back to you shortly.');
  };

  return (
    <div className="page-wrapper" style={{ backgroundColor: '#fff' }}>
      <Navbar activePage="Contact us" />

      {/* Hero Banner */}
      <div style={{ width: '100%', minHeight: 'clamp(180px, 20vw, 280px)', position: 'relative' }}>
        <img
          src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/fb6b9e67-9b65-4a64-8b01-1f947f3b5543.png"
          alt="Background"
          style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }}
        />
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)' }} />
        <img
          src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/9e4fd535-e0f3-4028-9382-450375d5b57e.svg"
          alt="Pattern"
          className="hide-mobile"
          style={{ position: 'absolute', right: 0, bottom: 0, width: '220px' }}
        />

        <div style={{
          position: 'absolute',
          left: 'clamp(16px, 5vw, 100px)',
          top: '50%', transform: 'translateY(-50%)',
          display: 'flex', flexDirection: 'column', gap: '12px'
        }}>
          <span style={{
            color: '#FE5203', fontSize: 'clamp(10px, 0.9vw, 12px)', fontWeight: 700,
            letterSpacing: '2.4px', textTransform: 'uppercase',
            fontFamily: '"Montserrat", sans-serif'
          }}>REACH OUT TO US</span>
          <div>
            <div style={{
              fontSize: 'clamp(32px, 3.8vw, 52px)', fontWeight: 300, color: 'white',
              fontFamily: '"Montserrat", sans-serif'
            }}>GET IN</div>
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <span style={{
                fontSize: 'clamp(32px, 3.8vw, 52px)', fontWeight: 900, color: 'white',
                fontFamily: '"Montserrat", sans-serif'
              }}>TOUCH.</span>
              <div style={{
                position: 'absolute', bottom: 2, left: 0, width: '100%',
                height: '3px', backgroundColor: '#FE5203'
              }} />
            </div>
          </div>
        </div>
      </div>

      {/* Contact Cards */}
      <section style={{
        display: 'flex', gap: '16px', padding: 'clamp(24px, 3vw, 40px) clamp(16px, 4vw, 64px)',
        backgroundColor: 'white', flexWrap: 'wrap', justifyContent: 'center'
      }}>
        {[
          { icon: "871231a0-d586-400f-b4a5-d1aa048a62db.svg", label: "CALL US", value: "+420 776 516 172" },
          { icon: "1cd476dd-f9b5-413a-94a1-57068ad497a7.svg", label: "WHATSAPP", value: "+420 776 516 172" },
          { icon: "375329d2-857d-4762-91bd-8c9cc0eb778a.svg", label: "EMAIL US", value: "info@amngrouptyres.com" },
          { icon: "873e4610-96dd-4ac2-8fb0-0d2f8ddd729a.svg", label: "VISIT US", value: "Hronětice 55, Kostomlaty nad Labem", multi: true }
        ].map((item: any, i) => (
          <div key={i} style={{
            flex: '1 1 240px', maxWidth: '316px',
            backgroundColor: '#EEEEEE', borderTop: '3px solid #FE5203',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            padding: 'clamp(24px, 2vw, 32px) clamp(16px, 1.5vw, 24px)',
            textAlign: 'center'
          }}>
            <img
              src={`https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/${item.icon}`}
              alt={item.label}
              style={{ height: '48px', marginBottom: '16px' }}
            />
            <span style={{
              color: '#FE5203', fontSize: '12px', fontWeight: 700,
              letterSpacing: '1.8px', marginBottom: '8px', fontFamily: '"Montserrat", sans-serif'
            }}>{item.label}</span>
            <span style={{ fontSize: 'clamp(13px, 1.1vw, 15px)', fontWeight: 700, whiteSpace: item.multi ? 'pre-line' : 'normal' }}>
              {item.value}
            </span>
          </div>
        ))}
      </section>

      {/* Main Content Section: Info + Form */}
      <section className="stack-mobile" style={{ display: 'flex', width: '100%', minHeight: 'auto' }}>
        <div style={{
          flex: '1 1 45%', backgroundColor: '#EEEEEE',
          padding: 'clamp(32px, 3vw, 48px) clamp(24px, 3vw, 48px) clamp(32px, 3vw, 48px) clamp(24px, 5vw, 100px)',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          gap: '24px', position: 'relative'
        }}>
          <div>
            <span style={{
              color: '#FE5203', fontSize: 'clamp(10px, 0.9vw, 12px)', fontWeight: 700,
              letterSpacing: '2.4px', textTransform: 'uppercase',
              fontFamily: '"Montserrat", sans-serif'
            }}>CONTACT INFORMATION</span>
            <div style={{ marginTop: '12px' }}>
              <div style={{ fontSize: 'clamp(24px, 2.5vw, 36px)', fontWeight: 300 }}>LET'S</div>
              <div style={{ fontSize: 'clamp(24px, 2.5vw, 36px)', fontWeight: 800 }}>TALK.</div>
            </div>
            <p style={{
              marginTop: '12px', fontSize: 'clamp(14px, 1.2vw, 18px)', lineHeight: '1.3',
              color: '#262626', fontWeight: 400, maxWidth: '400px'
            }}>
              Partner with a trusted global tyre wholesaler. Get competitive prices, bulk availability, and seamless export services. Reach out now and grow your business with AMN Tyres.
            </p>

            <div style={{ marginTop: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { icon: "36a5878f-3919-4163-98d5-261394b87e08.svg", title: "+420 774 449 638", sub: "Main Office Line" },
                { icon: "20b80a45-ba1f-4c28-bd06-ef1ac7f40eda.svg", title: "info@amngrouptyres.com", sub: "General Enquiries" },
                { icon: "070ef13b-2fc1-41a4-9862-4c28d48967f3.svg", title: "Hronětice 55,", sub: "Kostomlaty nad Labem" }
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{
                    width: '36px', height: '36px', backgroundColor: '#FE5203',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    <img
                      src={`https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/${item.icon}`}
                      alt="icon"
                    />
                  </div>
                  <div>
                    <div style={{ fontSize: 'clamp(13px, 1.1vw, 16px)', fontWeight: 700 }}>{item.title}</div>
                    <div style={{ fontSize: '11px', color: '#383838' }}>{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ width: '100%', height: '1px', backgroundColor: '#333', margin: '28px 0' }} />

            <span style={{ color: '#FE5203', fontSize: '9px', fontWeight: 700, letterSpacing: '1.8px' }}>
              BUSINESS HOURS
            </span>
            <div style={{ fontSize: 'clamp(12px, 1vw, 14px)', fontWeight: 700, marginTop: '8px' }}>
              Monday - Saturday from 8:00am – 5:00pm
            </div>
          </div>

          <div>
            <span style={{ color: '#888', fontSize: '9px', fontWeight: 600, letterSpacing: '1.8px' }}>
              FOLLOW US
            </span>
            <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
              <img
                src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/0576095a-e529-486a-8102-c8937ba6400f.svg"
                alt="Social"
              />
            </div>
            <img
              src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/053a52e0-4e96-400f-a809-04e4b2d4cc3e.svg"
              alt="Decorative"
              className="hide-mobile"
              style={{ position: 'absolute', right: '0px', bottom: '0px', width: 'clamp(60px, 6vw, 100px)' }}
            />
          </div>
        </div>

        {/* Right: Form */}
        <div style={{ flex: '1 1 55%', backgroundColor: 'white', padding: 'clamp(24px, 3vw, 48px)' }}>
          <form onSubmit={handleSubmit} style={{ position: 'relative', width: '100%', maxWidth: '644px' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px'
            }}>
              <div style={{ width: '3px', height: '18px', backgroundColor: '#FE5203' }} />
              <span style={{
                color: '#FE5203', fontSize: 'clamp(10px, 0.9vw, 12px)',
                fontWeight: 700, letterSpacing: '2.4px'
              }}>SEND A MESSAGE</span>
            </div>
            <h2 style={{
              fontSize: 'clamp(22px, 2vw, 28px)', fontWeight: 800, margin: '0 0 32px 0'
            }}>
              WE'D LOVE TO HEAR FROM YOU.
            </h2>

            <div style={{ marginBottom: 'clamp(24px, 2vw, 32px)' }}>
              <span style={{
                color: 'rgba(254, 82, 3, 1)', fontSize: '9px',
                fontFamily: '"Montserrat", sans-serif', fontWeight: 700,
                letterSpacing: '1.8px', textTransform: 'uppercase'
              }}>WHAT'S THIS ABOUT?</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '11px', marginTop: '12px' }}>
                {inquiryTypes.map(type => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setInquiryType(type)}
                    style={{
                      padding: '8px 16px', fontSize: '11px', fontWeight: 700,
                      textTransform: 'uppercase', cursor: 'pointer',
                      border: inquiryType === type ? '2px solid #FE5203' : '2px solid #1A1A1A',
                      backgroundColor: inquiryType === type ? '#FE5203' : 'transparent',
                      color: inquiryType === type ? 'white' : 'black',
                      transition: 'all 0.2s'
                    }}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px', marginBottom: '24px'
            }}>
              {[{ label: 'Full Name *', name: 'fullName', placeholder: 'John Doe', required: true },
                { label: 'Phone Number *', name: 'phoneNumber', placeholder: '+420', required: true },
                { label: 'Email Address *', name: 'email', placeholder: 'you@email.com', required: true },
                { label: 'Company / Vehicle Type', name: 'company', placeholder: 'Toyota Corolla / ABC Ltd.', optional: true }
              ].map(field => (
                <div key={field.name} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{
                    color: 'rgba(254, 82, 3, 1)', fontSize: '9px',
                    fontFamily: '"Montserrat", sans-serif', fontWeight: 700,
                    letterSpacing: '1.8px', textTransform: 'uppercase'
                  }}>
                    {field.label}
                    {field.optional && <span style={{ color: '#999' }}> (Optional)</span>}
                  </label>
                  <input
                    type={field.name === 'email' ? 'email' : 'text'}
                    name={field.name} placeholder={field.placeholder}
                    required={field.required}
                    style={{
                      width: '100%', backgroundColor: 'transparent', border: 'none',
                      borderBottom: '2px solid rgba(204, 204, 204, 1)',
                      padding: '1px 0 9px 0', fontSize: '14px',
                      fontFamily: '"Montserrat", sans-serif', fontWeight: 500,
                      color: 'rgba(0, 0, 0, 1)', outline: 'none',
                      transition: 'border-color 0.2s ease'
                    }}
                    onChange={handleInputChange}
                    onFocus={e => e.target.style.borderColor = '#FE5203'}
                    onBlur={e => e.target.style.borderColor = 'rgba(204, 204, 204, 1)'}
                  />
                </div>
              ))}
            </div>

            <div style={{ marginBottom: '40px' }}>
              <label style={{
                color: 'rgba(254, 82, 3, 1)', fontSize: '9px',
                fontFamily: '"Montserrat", sans-serif', fontWeight: 700,
                letterSpacing: '1.8px', textTransform: 'uppercase', display: 'block',
                marginBottom: '8px'
              }}>Message *</label>
              <textarea name="message" placeholder="Tell us how we can help you..."
                required onChange={handleInputChange}
                style={{
                  width: '100%', backgroundColor: 'transparent', border: 'none',
                  borderBottom: '2px solid rgba(204, 204, 204, 1)',
                  padding: '1px 0 9px 0', fontSize: '14px',
                  fontFamily: '"Montserrat", sans-serif', fontWeight: 500,
                  color: 'rgba(0, 0, 0, 1)', outline: 'none',
                  transition: 'border-color 0.2s ease', minHeight: '100px',
                  resize: 'vertical'
                }}
                onFocus={e => e.target.style.borderColor = '#FE5203'}
                onBlur={e => e.target.style.borderColor = 'rgba(204, 204, 204, 1)'}
              />
            </div>

            <button type="submit" style={{
              width: '100%', height: '50px', backgroundColor: '#FE5203', color: 'white',
              border: 'none', fontSize: '14px', fontWeight: 900, letterSpacing: '2.1px',
              textTransform: 'uppercase', cursor: 'pointer', transition: 'background-color 0.2s'
            }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#e04a02'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#FE5203'}>
              SEND MESSAGE →
            </button>

            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '20px', marginTop: '16px'
            }}>
              <button type="button" style={{
                height: '38px', border: '2px solid #1A1A1A', backgroundColor: 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                cursor: 'pointer', fontSize: '11px', fontWeight: 700
              }}>
                <img src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/0964869c-a17f-4688-bfc7-fdb3f1fdadf1.svg" alt="Phone" />
                CALL US INSTEAD
              </button>
              <button type="button" style={{
                height: '38px', border: '2px solid #1A1A1A', backgroundColor: 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                cursor: 'pointer', fontSize: '11px', fontWeight: 700
              }}>
                <img src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/fc3aa3fa-faaf-4380-b4b0-5a2bdd4cfa9f.svg" alt="WhatsApp" />
                WHATSAPP US
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Locations Map Section */}
      <section style={{
        padding: 'clamp(32px, 3.5vw, 56px) clamp(16px, 4vw, 64px)',
        backgroundColor: 'white', display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '16px'
      }}>
        <span style={{
          color: '#FE5203', fontSize: 'clamp(14px, 1.4vw, 20px)', fontWeight: 700,
          letterSpacing: '2.4px', textTransform: 'uppercase'
        }}>our warehouse location</span>
        <div style={{
          width: '100%', minHeight: 'clamp(250px, 30vw, 396px)',
          border: '2px solid #FE5203', position: 'relative', overflow: 'hidden'
        }}>
          <img
            src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/bd70cfc4-11e5-4d6e-a61b-9c2141a29e55.png"
            alt="Map"
            style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }}
          />
          <div style={{
            position: 'absolute', inset: 0, backgroundColor: 'rgba(26,26,26,0.5)',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', textAlign: 'center', color: 'white'
          }}>
            <div style={{
              width: '56px', height: '56px', backgroundColor: '#FE5203',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '12px'
            }}>
              <img
                src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/d5b25d73-e3a9-410f-8ec9-4de8f8138057.svg"
                alt="Map Pin"
              />
            </div>
            <div style={{
              fontSize: '14px', fontWeight: 700, letterSpacing: '0.7px',
              textTransform: 'uppercase', marginBottom: '4px'
            }}>
              Map Loading...
            </div>
            <div style={{ fontSize: '12px', color: '#CCC' }}>Hronětice 55, Kostomlaty nad Labem</div>
          </div>
        </div>
        <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" style={{
          color: '#FE5203', fontSize: '12px', fontWeight: 700,
          letterSpacing: '2.4px', textDecoration: 'none'
        }}>
          OPEN IN GOOGLE MAPS →
        </a>
      </section>

      {/* Speak to Expert CTA */}
      <section className="stack-mobile" style={{
        padding: 'clamp(40px, 5vw, 80px) clamp(16px, 3vw, 48px)',
        backgroundColor: '#EEEEEE',
        position: 'relative', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: '16px',
        minHeight: 'clamp(280px, 25vw, 390px)'
      }}>
        <span style={{
          color: '#FE5203', fontSize: 'clamp(10px, 0.9vw, 12px)', fontWeight: 700,
          letterSpacing: '2.4px', textTransform: 'uppercase'
        }}>NOT SURE WHAT YOU NEED?</span>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 'clamp(28px, 3vw, 44px)', fontWeight: 300 }}>SPEAK TO</div>
          <div style={{ fontSize: 'clamp(28px, 3vw, 44px)', fontWeight: 900 }}>AN EXPERT.</div>
        </div>
        <p style={{ color: '#383838', fontSize: '13px' }}>
          Our team knows tyres inside and out. Ask us anything.
        </p>
        <div className="stack-mobile" style={{ display: 'flex', gap: '16px' }}>
          <button style={{
            backgroundColor: '#FE5203', color: 'white', border: 'none',
            padding: '12px 32px', fontSize: '14px', fontWeight: 900,
            letterSpacing: '1.4px', cursor: 'pointer'
          }}>BROWSE PRODUCTS →</button>
          <button style={{
            backgroundColor: 'transparent', border: '2px solid black',
            padding: '12px 32px', fontSize: '14px', fontWeight: 900,
            letterSpacing: '1.4px', cursor: 'pointer'
          }}>CALL NOW</button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
