'use client';
import { useState, useRef, FormEvent } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BackgroundLine } from '@/components/BackgroundLine';
import { QuoteMark } from '@/components/QuoteMark';

const buttonHoverEffect = (e: React.MouseEvent<HTMLButtonElement>) => {
  e.currentTarget.style.filter = 'brightness(1.1)';
  e.currentTarget.style.transform = 'translateY(-1px)';
};
const buttonResetEffect = (e: React.MouseEvent<HTMLButtonElement>) => {
  e.currentTarget.style.filter = 'brightness(1)';
  e.currentTarget.style.transform = 'translateY(0)';
};

const SectionTitle = ({ text, color = '#FE5203' }: { text: string; color?: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
    <div style={{ width: '3px', height: '16px', backgroundColor: color }} />
    <span style={{
      fontSize: 'clamp(10px, 1.2vw, 14px)', fontWeight: 600, color,
      fontFamily: 'Montserrat', textTransform: 'uppercase', letterSpacing: '2.2px'
    }}>{text}</span>
  </div>
);

export default function HomeLandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    fullName: '', phoneNumber: '', email: '', tyreType: '', message: ''
  });
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert('Thank you for your inquiry. Our team will contact you shortly.');
  };

  return (
    <div className="page-wrapper">
      <Navbar activePage="Home" />

      {/* Hero Section */}
      <section className="stack-mobile" style={{
        width: '100%', minHeight: 'auto',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        display: 'flex', alignItems: 'center',
        padding: '80px clamp(16px, 5vw, 100px)',
        gap: 'clamp(24px, 4vw, 60px)',
        position: 'relative', overflow: 'hidden'
      }}>
        <div style={{
          flex: '1 1 50%',
          display: 'flex', flexDirection: 'column', gap: 'clamp(16px, 2.5vw, 32px)'
        }}>
          <div>
            <span style={{
              fontSize: 'clamp(36px, 5vw, 72px)',
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 400, color: 'black', textTransform: 'uppercase',
              lineHeight: '1.1', letterSpacing: '-0.05em',
              display: 'block'
            }}>AMN Tyres – Quality Tyres </span>
            <span style={{
              fontSize: 'clamp(36px, 5vw, 72px)',
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 900, color: 'black', textTransform: 'uppercase',
              lineHeight: '1.1', letterSpacing: '-0.05em',
              display: 'block'
            }}>WholesaleR</span>
          </div>
          <p style={{
            color: 'rgba(67, 67, 67, 1)',
            fontSize: 'clamp(14px, 1.4vw, 20px)',
            fontFamily: '"Montserrat", sans-serif', fontWeight: 700,
            letterSpacing: '2px', textTransform: 'uppercase',
            lineHeight: '1.4', margin: 0
          }}>
            Your trusted wholesale supplier of premium part-worn, older DOT, and new tyres.
          </p>
          <div className="stack-mobile" style={{ display: 'flex', gap: 'clamp(12px, 1.5vw, 24px)' }}>
            <button style={{
              padding: 'clamp(14px, 1.5vw, 22px) clamp(24px, 2.5vw, 40px)',
              backgroundColor: 'rgba(254, 82, 3, 1)',
              border: 'none', cursor: 'pointer', transition: 'all 0.2s'
            }} onMouseEnter={buttonHoverEffect} onMouseLeave={buttonResetEffect}>
              <span style={{
                fontSize: 'clamp(14px, 1.2vw, 18px)',
                fontFamily: '"Montserrat", sans-serif',
                fontWeight: 900, color: 'black', textTransform: 'uppercase',
                letterSpacing: '1.8px'
              }}>Contact Now</span>
            </button>
            <button style={{
              padding: 'clamp(12px, 1.5vw, 20px) clamp(24px, 2.5vw, 40px)',
              border: '2px solid black',
              backgroundColor: 'transparent', cursor: 'pointer',
              transition: 'all 0.2s'
            }} onMouseEnter={buttonHoverEffect} onMouseLeave={buttonResetEffect}>
              <span style={{
                fontSize: 'clamp(14px, 1.2vw, 18px)',
                fontFamily: '"Montserrat", sans-serif',
                fontWeight: 900, color: 'black', textTransform: 'uppercase',
                letterSpacing: '1.8px'
              }}>Explore Brands</span>
            </button>
          </div>
        </div>

        <div style={{
          flex: '1 1 50%', maxWidth: '100%',
          minHeight: 'clamp(300px, 35vw, 474px)',
          backgroundColor: 'white',
          border: 'clamp(4px, 0.7vw, 10px) solid #FE5203',
          position: 'relative', overflow: 'hidden'
        }}>
          <img
            src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/12b92558-7104-4007-b57b-60753c62843a.png"
            alt="Tyre Featured"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </section>

      {/* Intro Section */}
      <section className="stack-mobile" style={{
        width: '100%', display: 'flex',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        minHeight: 'auto'
      }}>
        <div style={{
          flex: '1 1 50%',
          backgroundColor: 'rgba(244, 244, 244, 1)',
          borderLeft: 'clamp(6px, 0.8vw, 12px) solid #1A1A1A',
          padding: 'clamp(24px, 3vw, 48px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          minHeight: 'clamp(300px, 40vw, 643px)'
        }}>
          <div style={{
            width: '100%', height: '100%', border: 'clamp(8px, 1vw, 16px) solid #1A1A1A',
            position: 'relative', overflow: 'hidden', minHeight: 'clamp(250px, 35vw, 500px)'
          }}>
            <img
              src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/29a1a59b-ff17-4fb0-8783-f5a509e47260.jpg"
              alt="Fitting Bay"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
        <div style={{
          flex: '1 1 50%',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          padding: 'clamp(32px, 5vw, 96px) clamp(24px, 5vw, 96px)',
          boxSizing: 'border-box'
        }}>
          <SectionTitle text="AMN TYRES" />
          <div>
            <h2 style={{
              margin: 0, fontSize: 'clamp(24px, 2.8vw, 40px)',
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 400, color: '#1A1A1A', textTransform: 'uppercase',
              letterSpacing: '-0.05em'
            }}>Trusted Global Supplier of</h2>
            <h2 style={{
              margin: 0, fontSize: 'clamp(28px, 3vw, 44px)',
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 900, color: '#1A1A1A', textTransform: 'uppercase',
              letterSpacing: '-0.05em'
            }}>Wholesale Tyres</h2>
          </div>
          <p style={{
            marginTop: '16px', color: 'rgba(26, 26, 26, 0.8)',
            fontSize: 'clamp(14px, 1.2vw, 18px)',
            fontFamily: '"Montserrat", sans-serif',
            fontWeight: 500, lineHeight: '1.6', letterSpacing: '0.9px',
            textAlign: 'justify'
          }}>
            AMN Tyres is a leading wholesale supplier of high-quality part-worn, older DOT, and brand-new tyres, serving customers across the globe. With a strong and reliable distribution network, we proudly supply tyres to all major continents, including Africa, Middle East, Europe, North America, South America, Pakistan.{'\n\n'}
            Our commitment to quality, consistency, and competitive pricing makes us a trusted partner for businesses seeking dependable tyre solutions at scale.
          </p>
          <button style={{
            width: 'fit-content', minWidth: '180px',
            marginTop: 'clamp(16px, 2vw, 32px)',
            padding: 'clamp(12px, 1.2vw, 16px) clamp(24px, 2.5vw, 32px)',
            backgroundColor: 'rgba(254, 82, 3, 1)', border: 'none',
            cursor: 'pointer', transition: 'all 0.2s'
          }} onMouseEnter={buttonHoverEffect} onMouseLeave={buttonResetEffect}>
            <span style={{
              color: 'white', fontSize: 'clamp(12px, 1vw, 14px)',
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1.4px'
            }}>Read Our Story</span>
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{
        width: '100%',
        backgroundColor: 'rgba(238, 238, 238, 1)',
        borderTop: '4px solid #FE5203',
        display: 'flex', flexWrap: 'wrap',
        padding: 'clamp(24px, 3vw, 48px) clamp(24px, 3vw, 44px)',
        boxSizing: 'border-box',
        justifyContent: 'space-around', gap: '24px'
      }}>
        {[
          { val: '20+', label: 'Years in market' },
          { val: '500,000+', label: 'Tyres supplied' },
          { val: '10+', label: 'Partner Brands' }
        ].map((stat, i) => (
          <div key={i} style={{
            flex: '1 1 200px', display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: '8px', textAlign: 'center'
          }}>
            <span className="stat-number" style={{
              fontSize: 'clamp(36px, 4.5vw, 64px)',
              fontWeight: 900, color: '#FE5203', fontFamily: 'Montserrat'
            }}>{stat.val}</span>
            <span style={{
              fontSize: 'clamp(11px, 1vw, 14px)',
              fontWeight: 700, color: '#313131', fontFamily: 'Montserrat',
              textTransform: 'uppercase', letterSpacing: '2.8px'
            }}>{stat.label}</span>
          </div>
        ))}
      </section>

      {/* Brands Section */}
      <section style={{
        width: '100%', display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '16px',
        padding: 'clamp(32px, 5vw, 80px) clamp(16px, 3vw, 48px)'
      }}>
        <h2 style={{
          fontSize: 'clamp(36px, 5vw, 72px)',
          fontWeight: 800, color: '#1A1A1A',
          fontFamily: 'Montserrat', textTransform: 'uppercase',
          letterSpacing: '-0.05em', margin: 0, textAlign: 'center'
        }}>TYRE BRANDS</h2>
        <div style={{ display: 'flex', width: '100%', flexWrap: 'wrap' }}>
          {[
            'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/1a74fa59-df9c-4240-a0ea-93b332511d33.png',
            'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/40fd66c9-8ce2-4c93-b61f-b51b5f4c8ad6.png',
            'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/08d63362-8e83-4aea-b6ed-4bf6ac905338.png',
            'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/2a61bf53-c259-44cd-a3f7-96f43dde4970.png'
          ].map((src, i) => (
            <div key={i} style={{
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              backgroundColor: 'rgba(255, 255, 255, 1)',
              border: '1.8px solid rgba(0, 0, 0, 1)',
              boxSizing: 'border-box', height: '134px', flex: '1 1 280px'
            }}>
              <img src={src} alt="Brand" style={{ maxWidth: '80%', maxHeight: '60px', objectFit: 'contain' }} />
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', width: '100%', flexWrap: 'wrap' }}>
          {[
            'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/ee5e0606-5437-4f46-87d3-7c7a68cb93a6.png',
            'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/07bdee43-a86d-40d4-905b-fc1f1159ef10.png',
            'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/f9c91319-0860-4386-884e-f1f8c2654270.png',
            'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/bb4e42b5-88d2-4319-8391-0dd70cb75ebb.png'
          ].map((src, i) => (
            <div key={i} style={{
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              backgroundColor: 'rgba(255, 255, 255, 1)',
              border: '1.8px solid rgba(0, 0, 0, 1)',
              boxSizing: 'border-box', height: '134px', flex: '1 1 280px'
            }}>
              <img src={src} alt="Brand" style={{ maxWidth: '80%', maxHeight: '60px', objectFit: 'contain' }} />
            </div>
          ))}
        </div>
        <div style={{
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          backgroundColor: 'rgba(255, 255, 255, 1)',
          border: '1.8px solid rgba(0, 0, 0, 1)',
          boxSizing: 'border-box', height: '134px',
          width: '100%', maxWidth: '360px'
        }}>
          <img
            src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/c60a0484-d874-4ab5-89c2-d8ea0ccbea28.png"
            alt="Michelin"
            style={{ maxWidth: '80%', maxHeight: '87px', objectFit: 'contain' }}
          />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="stack-mobile" style={{
        width: '100%',
        backgroundColor: 'rgba(238, 238, 238, 1)',
        display: 'flex', padding: 'clamp(32px, 4vw, 64px) clamp(16px, 4vw, 56px)',
        gap: 'clamp(24px, 4vw, 60px)'
      }}>
        <div style={{
          flex: '1 1 45%', maxWidth: '648px',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center'
        }}>
          <SectionTitle text="Why Choose Us" />
          <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 52px)', fontFamily: 'Montserrat', fontWeight: 300, margin: 0 }}>THE REASON</h2>
          <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 52px)', fontFamily: 'Montserrat', fontWeight: 900, margin: 0, paddingBottom: 'clamp(16px, 2vw, 32px)' }}>WE LEAD.</h2>
          <BackgroundLine style={{ marginBottom: 'clamp(16px, 2vw, 32px)' }} />
          <p style={{
            maxWidth: '450px', fontSize: 'clamp(14px, 1.2vw, 18px)',
            fontFamily: 'Montserrat', fontWeight: 300, lineHeight: '1.4',
            color: '#242424', textAlign: 'justify',
            marginBottom: 'clamp(24px, 3vw, 48px)'
          }}>
            At AMN Tyres, we lead the market through a combination of quality, reliability, and global reach. Our extensive stock of part-worn, older DOT, and new tyres ensures consistent availability to meet diverse customer needs.
          </p>
          <div style={{
            display: 'flex', width: '100%', maxWidth: '380px', height: '87px'
          }}>
            {[
              { val: '28+', label: 'Years' },
              { val: '500,000+', label: 'Tyres' },
              { val: '20+', label: 'Brands' }
            ].map((item, i) => (
              <div key={i} style={{
                flex: 1, backgroundColor: '#FE5203', display: 'flex',
                flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
                borderRight: i < 2 ? '1px solid rgba(255,255,255,0.2)' : 'none'
              }}>
                <span style={{ fontSize: 'clamp(20px, 2vw, 28px)', fontWeight: 900, color: 'white', fontFamily: 'Montserrat' }}>{item.val}</span>
                <span style={{ fontSize: '10px', fontWeight: 700, color: 'white', opacity: 0.85, textTransform: 'uppercase', letterSpacing: '1px' }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          flex: '1 1 55%',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 'clamp(12px, 1.5vw, 24px)'
        }}>
          {[
            { title: 'WORLDWIDE EXPORT', icon: 'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/dc59c5a1-ddf2-4ee1-92cb-d13169a9f427.svg', desc: 'With a strong logistics network and efficient shipping processes, we export wholesale tyres to Africa, Europe, North America, South America, Pakistan, Somalia, UK and UAE.', border: '#FE5203' },
            { title: 'ESTABLISHED SINCE 2006', icon: 'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/2e7cdf23-2099-4c25-ab61-93c6daa7c799.svg', desc: 'Established in 1998, AMN Tyres has grown into a trusted name in the global tyre wholesale industry. With decades of experience, we have built a strong reputation.', border: '#3A3A3A' },
            { title: 'BEST PRICE GUARANTEE', icon: 'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/a323cf79-6611-48e8-8fd0-4b79c5e9efa6.svg', desc: 'At AMN Tyres, we are committed to offering the best price guarantee without compromising on quality through bulk purchasing power and efficient operations.', border: '#3A3A3A' },
            { title: 'AVAILAIBILITY ALL YEAR', icon: 'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/cf5a827a-ff8d-492a-8353-b281525783d1.svg', desc: 'We ensure year-round availability of part-worn, older DOT, and new tyres to meet continuous demands with a strong inventory system and consistent supply chain.', border: '#3A3A3A' }
          ].map((card, i) => (
            <div key={i} style={{
              backgroundColor: 'white', borderTop: `3px solid ${card.border}`,
              padding: 'clamp(16px, 1.5vw, 24px)',
              display: 'flex', flexDirection: 'column', gap: '15px'
            }}>
              <div style={{ width: '70px', height: '70px', backgroundColor: '#FE5203', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <img src={card.icon} alt={card.title} style={{ width: '42px' }} />
              </div>
              <h3 style={{ fontSize: 'clamp(16px, 1.4vw, 20px)', fontFamily: 'Montserrat', fontWeight: 700, color: 'black', margin: 0, textTransform: 'uppercase', letterSpacing: '0.3px' }}>{card.title}</h3>
              <p style={{ fontSize: 'clamp(13px, 1.1vw, 16px)', fontFamily: 'Montserrat', color: '#6B7280', lineHeight: '1.5', margin: 0 }}>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="stack-mobile" style={{
        width: '100%', backgroundColor: '#FE5203',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        padding: 'clamp(20px, 3vw, 40px) clamp(16px, 5vw, 100px)',
        boxSizing: 'border-box', gap: '16px'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{
            fontSize: 'clamp(16px, 1.4vw, 20px)',
            fontWeight: 900, color: 'white', fontFamily: 'Montserrat',
            textTransform: 'uppercase'
          }}>Ready to find your perfect tyre?</span>
          <span style={{
            fontSize: 'clamp(14px, 1.2vw, 18px)',
            fontWeight: 400, color: '#0D0D0D', fontFamily: 'Montserrat'
          }}>Speak to a specialist today</span>
        </div>
        <button style={{
          minWidth: '200px', height: '51.5px', backgroundColor: '#0D0D0D',
          border: 'none', cursor: 'pointer', display: 'flex',
          alignItems: 'center', justifyContent: 'center', gap: '10px',
          padding: '0 20px', transition: 'all 0.2s'
        }} onMouseEnter={buttonHoverEffect} onMouseLeave={buttonResetEffect}>
          <span style={{
            color: 'white', fontSize: '13px', fontWeight: 700,
            fontFamily: 'Montserrat', textTransform: 'uppercase',
            letterSpacing: '1.95px'
          }}>GET FREE Quote</span>
          <img src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/cf27e8ac-795e-4b63-af3b-1666e0f149ac.svg" alt="Arrow" style={{ width: '10.5px' }} />
        </button>
      </section>

      {/* Wholesale Solutions */}
      <section style={{
        width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: 'clamp(40px, 5vw, 80px) clamp(16px, 3vw, 48px)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(24px, 3vw, 40px)' }}>
          <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 52px)', fontFamily: 'Montserrat', fontWeight: 300, margin: 0, textTransform: 'uppercase' }}>Wholesale</h2>
          <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 52px)', fontFamily: 'Montserrat', fontWeight: 900, margin: 0, textTransform: 'uppercase' }}>Solutions.</h2>
          <BackgroundLine style={{ margin: '24px auto' }} />
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 'clamp(16px, 1.5vw, 24px)',
          width: '100%', maxWidth: '960px'
        }}>
          {[
            { title: 'bulk orders', icon: 'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/a344df19-6705-4aeb-bd1b-618181aa7f52.svg' },
            { title: 'Container shipments', icon: 'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/1d1608b6-3d7f-4bcf-8151-25a95b964105.svg' },
            { title: 'Export services', icon: 'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/461aa38a-2d04-4dd4-8990-6e26043f7307.svg' },
            { title: 'Custom offers for dealers', icon: 'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/d57d4e6c-b980-47af-a002-847c34c819ef.svg' }
          ].map((item, i) => (
            <div key={i} style={{
              border: '7px solid black',
              boxSizing: 'border-box', padding: 'clamp(24px, 2.5vw, 36px)',
              position: 'relative',
              display: 'flex', flexDirection: 'column',
              justifyContent: 'flex-end',
              minHeight: '200px'
            }}>
              <img src={item.icon} alt={item.title} style={{
                width: 'clamp(50px, 5vw, 80px)',
                position: 'absolute', left: 'clamp(24px, 2.5vw, 36px)',
                top: 'clamp(24px, 2.5vw, 36px)'
              }} />
              <span style={{
                fontSize: 'clamp(16px, 1.4vw, 20px)',
                fontWeight: 700, fontFamily: 'Montserrat',
                textTransform: 'uppercase', color: 'black'
              }}>{item.title}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Secondary Banner */}
      <section style={{
        width: '100%', minHeight: 'clamp(200px, 18vw, 280px)',
        backgroundColor: '#EEEEEE',
        overflow: 'hidden', display: 'flex', alignItems: 'center',
        position: 'relative'
      }}>
        <div style={{
          width: 'clamp(60px, 7vw, 106px)', height: '100%',
          backgroundColor: '#FE5203',
          position: 'absolute', right: 'clamp(200px, 30vw, 400px)'
        }} />
        <div style={{
          padding: 'clamp(24px, 4vw, 40px) clamp(16px, 5vw, 100px)',
          zIndex: 1, width: '100%'
        }}>
          <h2 style={{
            fontSize: 'clamp(22px, 2.5vw, 36px)',
            fontFamily: 'Montserrat', fontWeight: 900,
            textTransform: 'uppercase', letterSpacing: '-0.05em',
            lineHeight: '1.3', maxWidth: '700px'
          }}>
            Exporting Quality Tyres WorldWide – Reliable, Durable, Trusted
          </h2>
        </div>
      </section>

      {/* Categories Grid */}
      <section style={{
        width: '100%', maxWidth: '1240px', margin: '0 auto',
        border: '1.8px solid #1A1A1A',
        display: 'flex', flexWrap: 'wrap',
        marginTop: 'clamp(24px, 3vw, 48px)',
        marginBottom: 'clamp(24px, 3vw, 48px)'
      }}>
          {[
          { icon: '\uF5E4', title: 'SUV / 4x4 tyres', bg: '#FE5203', color: 'white', iconColor: 'white' },
          { icon: '\uF63C', title: 'Light truck \ntyres', bg: 'white', color: 'black', iconColor: '#9CA3AF' },
          { icon: '\uF0D1', title: 'Special tyres', bg: 'white', color: 'black', iconColor: '#9CA3AF' },
          { custom: true, title: 'Passenger car tyres', bg: 'white', color: 'black' }
        ].map((item: any, i) => (
          <div key={i} className={i < 3 ? 'cat-border-right' : ''} style={{
            flex: '1 1 220px',
            backgroundColor: item.bg,
            padding: 'clamp(20px, 2.5vw, 36.7px)',
            display: 'flex',
            flexDirection: 'column', justifyContent: 'space-between',
            cursor: 'pointer', transition: 'all 0.2s',
            minHeight: '200px', gap: '12px'
          }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#FE5203'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = item.bg; }}
          >
            {item.custom ? (
              <img src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/31044cf8-9c61-47af-bd11-99b2971f53b2.svg" alt="Car" style={{ width: '120px', maxWidth: '100%' }} />
            ) : (
              <span style={{
                fontSize: 'clamp(48px, 5vw, 76px)',
                fontFamily: '"Font Awesome 5 Free"', fontWeight: 900,
                color: item.iconColor
              }}>{item.icon}</span>
            )}
            <span style={{
              fontSize: 'clamp(20px, 2.2vw, 32px)',
              fontFamily: 'Montserrat', fontWeight: 900,
              textTransform: 'uppercase', color: item.color,
              lineHeight: '1.1', whiteSpace: 'pre-line'
            }}>{item.title}</span>
          </div>
        ))}
      </section>

      {/* Gallery Section */}
      <section style={{
        width: '100%',
        padding: 'clamp(32px, 6vw, 96px) clamp(16px, 8vw, 160px)',
        boxSizing: 'border-box'
      }}>
        <h2 style={{
          fontSize: 'clamp(36px, 5vw, 72px)',
          fontWeight: 800, fontFamily: 'Montserrat',
          textTransform: 'uppercase', letterSpacing: '-0.05em',
          lineHeight: '1.1', marginBottom: '16px'
        }}>See Our Work{"\n"}In Action</h2>
        <BackgroundLine style={{ width: 'clamp(180px, 20vw, 282px)', marginBottom: '24px' }} />
        <p style={{
          maxWidth: '672px', color: '#4B5563',
          fontSize: 'clamp(14px, 1.2vw, 18px)',
          fontFamily: 'Montserrat', fontWeight: 500,
          lineHeight: '1.5', marginBottom: '24px'
        }}>
          Explore our gallery to see the quality, scale, and professionalism behind AMN Tyres. From premium new tyres to carefully inspected part-worn and old DOT tyres.
        </p>
        <span style={{
          color: '#FE5203', fontSize: 'clamp(24px, 2.5vw, 36px)',
          fontWeight: 800, fontFamily: 'Montserrat',
          textTransform: 'uppercase', letterSpacing: '3.6px',
          display: 'block', marginBottom: 'clamp(16px, 2vw, 32px)'
        }}>Our Gallery</span>
        <div className="gallery-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0px', width: '100%', maxWidth: '1179px', margin: '0 auto'
        }}>
          {[
            '83357481-5fea-4322-ac3a-087989b6c31c.png',
            '2dc2a295-0843-4f46-b019-9178d8051e66.png',
            'a84cb831-c807-4693-ab2d-eb95d5f71701.png',
            'aa2b0937-ee9b-45f0-bd44-a29b383a0f4e.png',
            '642558c3-56da-4816-bc26-7b6be686a239.png',
            '77b3fe0b-29b3-47e7-bc5d-c129b2d6a1ed.png'
          ].map((img, idx) => (
            <div key={idx} style={{
              border: '5px solid black', boxSizing: 'border-box',
              aspectRatio: '393 / 189', overflow: 'hidden'
            }}>
              <img
                src={`https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/${img}`}
                alt={`Gallery item ${idx}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="stack-mobile" style={{
        width: '100%', display: 'flex', minHeight: 'auto'
      }}>
        <div style={{
          flex: '1 1 45%', backgroundColor: '#EEEEEE',
          padding: 'clamp(32px, 4vw, 64px) clamp(24px, 4vw, 56px)',
          borderTop: '4px solid #FE5203'
        }}>
          <h2 style={{ fontSize: 'clamp(32px, 3.5vw, 52px)', fontWeight: 800, fontFamily: 'Montserrat', color: 'black', margin: 0 }}>GET IN</h2>
          <h2 style={{ fontSize: 'clamp(32px, 3.5vw, 52px)', fontWeight: 800, fontFamily: 'Montserrat', color: '#FE5203', margin: '0 0 24px 0' }}>TOUCH</h2>
          <BackgroundLine style={{ marginBottom: '24px' }} />
          <p style={{
            maxWidth: '320px', fontSize: 'clamp(14px, 1.2vw, 18px)',
            color: '#262626', opacity: 0.75, fontFamily: 'Montserrat',
            lineHeight: '1.3', marginBottom: 'clamp(24px, 3vw, 48px)'
          }}>
            Partner with a trusted global tyre wholesaler. Get competitive prices, bulk availability, and seamless export services. Reach out now and grow your business with AMN Tyres.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {[
              { icon: 'b3def6ab-66e7-4786-959f-bf845db4e80f.svg', title: '+420 774 449 638', sub: 'Mon–Sat: 8:00 AM – 15:30 PM' },
              { icon: 'de68353a-8d5c-474d-aa3f-f157511fcb7a.svg', title: 'info@amngrouptyres.com', sub: 'We reply within 24 hours' },
              { icon: 'da0a8d7a-d87a-4780-b320-f1cf5868d8b4.svg', title: 'Hronětice 55,', sub: 'Kostomlaty nad Labem' }
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '16px' }}>
                <img src={`https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/${item.icon}`} alt="icon" style={{ width: '32px' }} />
                <div>
                  <div style={{ fontSize: 'clamp(14px, 1.1vw, 16px)', fontWeight: 600, color: 'black', fontFamily: 'Montserrat' }}>{item.title}</div>
                  <div style={{ fontSize: '12px', color: '#6B7280', fontFamily: 'Montserrat' }}>{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          flex: '1 1 55%', backgroundColor: 'white',
          padding: 'clamp(32px, 4vw, 64px) clamp(24px, 4vw, 56px)',
          boxSizing: 'border-box'
        }}>
          <form onSubmit={handleSubmit}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              gap: '12px', marginBottom: 'clamp(24px, 2.5vw, 40px)'
            }}>
              {['Car', 'SUV', 'Truck', 'Motorcycle'].map((type, idx) => (
                <button key={type} type="button" style={{
                  height: 'clamp(50px, 4.5vw, 70px)',
                  backgroundColor: idx === 0 ? '#FE5203' : '#1A1A1A',
                  border: 'none', cursor: 'pointer', display: 'flex',
                  flexDirection: 'column', alignItems: 'center',
                  justifyContent: 'center', gap: '8px'
                }}>
                  <span style={{ color: 'white', fontSize: '12px', fontWeight: 700, fontFamily: 'Montserrat', textTransform: 'uppercase' }}>{type}</span>
                </button>
              ))}
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: 'clamp(16px, 2vw, 32px)', marginBottom: 'clamp(24px, 2vw, 32px)'
            }}>
              {[
                { label: 'Full Name', name: 'fullName', placeholder: 'John Doe' },
                { label: 'Phone Number', name: 'phoneNumber', placeholder: '+420 ' },
                { label: 'Email Address', name: 'email', placeholder: 'john@example.com' },
                { label: 'Tyre Type', name: 'tyreType', placeholder: 'e.g. 225/45 R17' }
              ].map(field => (
                <div key={field.name}>
                  <label style={{
                    fontSize: '11px', fontWeight: 600, color: '#FE5203',
                    fontFamily: 'Montserrat', textTransform: 'uppercase',
                    display: 'block', marginBottom: '8px'
                  }}>{field.label}</label>
                  <input
                    name={field.name} placeholder={field.placeholder}
                    style={{
                      width: '100%', border: 'none',
                      borderBottom: '2px solid #1A1A1A',
                      padding: '13px 0', fontSize: '14px',
                      fontFamily: 'Montserrat', outline: 'none'
                    }}
                    onChange={handleInputChange}
                  />
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 'clamp(24px, 2.5vw, 40px)' }}>
              <label style={{
                fontSize: '11px', fontWeight: 600, color: '#FE5203',
                fontFamily: 'Montserrat', textTransform: 'uppercase',
                display: 'block', marginBottom: '8px'
              }}>Your Message</label>
              <textarea
                name="message"
                placeholder="Tell us what you need — tyre brand preference, installation date, or any questions..."
                style={{
                  width: '100%', border: 'none',
                  borderBottom: '2px solid #1A1A1A',
                  padding: '12px 0 72px 0', fontSize: '14px',
                  fontFamily: 'Montserrat', outline: 'none', resize: 'none'
                }}
                onChange={handleInputChange}
              />
            </div>
            <div style={{
              display: 'flex', alignItems: 'center',
              gap: '8px', marginBottom: '24px'
            }}>
              <input type="checkbox" required style={{ width: '16px', height: '16px' }} />
              <span style={{ fontSize: '11px', fontFamily: 'Montserrat', color: 'black' }}>I agree to the Privacy Policy and consent to being contacted.</span>
            </div>
            <button type="submit" style={{
              width: '100%', height: '50px', backgroundColor: '#FE5203',
              border: 'none', cursor: 'pointer', display: 'flex',
              alignItems: 'center', justifyContent: 'center', gap: '12px',
              transition: 'all 0.2s'
            }} onMouseEnter={buttonHoverEffect} onMouseLeave={buttonResetEffect}>
              <span style={{
                color: 'white', fontSize: '14px', fontWeight: 800,
                fontFamily: 'Montserrat', textTransform: 'uppercase',
                letterSpacing: '2.1px'
              }}>SEND INQUIRY</span>
              <img src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/2961142d-6e27-4aa3-83c6-f624520d793a.svg" alt="Send" />
            </button>
          </form>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{
        width: '100%',
        padding: 'clamp(32px, 5vw, 80px) clamp(16px, 2vw, 32px)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(32px, 4vw, 64px)' }}>
          <span style={{
            fontSize: 'clamp(24px, 2.5vw, 36px)',
            fontWeight: 300, fontFamily: 'Montserrat',
            letterSpacing: '9px', textTransform: 'uppercase'
          }}>WHAT OUR</span>
          <h2 style={{
            fontSize: 'clamp(24px, 2.5vw, 36px)',
            fontWeight: 900, fontFamily: 'Montserrat',
            letterSpacing: '1.8px', textTransform: 'uppercase', margin: 0
          }}>CLIENTS SAY?</h2>
        </div>
        <div style={{
          display: 'flex', gap: 'clamp(16px, 1.5vw, 24px)',
          justifyContent: 'center', flexWrap: 'wrap'
        }}>
          {[
            { name: 'Adam K', text: 'Fast delivery and great prices. Highly recommended.', bg: 'white' },
            { name: 'Petr M', text: 'Excellent service and quality tyres. Will buy again.', bg: '#EFEFEF' },
            { name: 'Ahmed Al Mansoori', text: 'The pricing and quality of old DOT and new tyres from AMN Tyres have helped us increase our margins significantly.', bg: 'white' }
          ].map((item, i) => (
            <div key={i} style={{
              flex: '1 1 300px', maxWidth: '424px',
              backgroundColor: item.bg,
              border: '1px solid #1A1A1A', position: 'relative',
              display: 'flex', flexDirection: 'column'
            }}>
              <div style={{ width: '100%', height: '3px', backgroundColor: '#FE5203' }} />
              <div style={{
                padding: 'clamp(24px, 2vw, 32px)',
                flex: 1, display: 'flex',
                flexDirection: 'column', gap: '12px'
              }}>
                <QuoteMark style={{ height: 'auto', marginBottom: '0' }}>"</QuoteMark>
                <img src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/fee88915-d60f-44aa-a23b-50982435c847.svg" alt="Rating" style={{ width: '100px' }} />
                <p style={{
                  color: '#4B5563', fontSize: 'clamp(14px, 1.1vw, 16px)',
                  fontFamily: 'Montserrat', lineHeight: '1.5', flex: 1
                }}>{item.text}</p>
                <div style={{ borderTop: '1.5px solid #C41E1E', paddingTop: '20px' }}>
                  <span style={{
                    fontSize: '15px', fontWeight: 700,
                    fontFamily: 'Montserrat', textTransform: 'uppercase',
                    letterSpacing: '0.37px'
                  }}>{item.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
