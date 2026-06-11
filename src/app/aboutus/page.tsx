'use client';
import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function AboutPage() {
  const [hoveredMember, setHoveredMember] = useState<number | null>(null);

  const brandFrameStyle: React.CSSProperties = {
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 1)',
    border: '1.8px solid rgba(0, 0, 0, 1)',
    boxSizing: 'border-box', height: '134px', flex: '1 1 280px'
  };

  return (
    <div className="page-wrapper">
      <Navbar activePage="About Us" />

      {/* Hero Section */}
      <header style={{
        width: '100%', minHeight: 'clamp(200px, 25vw, 320px)',
        position: 'relative', display: 'flex', alignItems: 'center',
        padding: '0 clamp(16px, 5vw, 100px)',
        boxSizing: 'border-box', overflow: 'hidden'
      }}>
        <img
          src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/f578e509-17e0-4023-828b-16b27530abf7.jpg"
          alt="Tyre Workshop"
          style={{
            position: 'absolute', top: 0, left: 0, width: '100%',
            height: '100%', objectFit: 'cover', zIndex: -2
          }}
        />
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%',
          height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.6)', zIndex: -1
        }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', zIndex: 1 }}>
          <span style={{
            color: 'rgba(254, 82, 3, 1)', fontSize: 'clamp(12px, 1vw, 14px)',
            fontFamily: '"Montserrat", sans-serif', fontWeight: 700,
            lineHeight: '20px', letterSpacing: '1.4px', textTransform: 'uppercase'
          }}>Who We Are</span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', flexWrap: 'wrap' }}>
            <h1 style={{
              fontSize: 'clamp(36px, 4.5vw, 60px)', fontWeight: 100, color: '#fff',
              fontFamily: 'Montserrat', textTransform: 'uppercase',
              margin: 0, letterSpacing: '-3px'
            }}>About</h1>
            <div style={{ position: 'relative' }}>
              <h1 style={{
                fontSize: 'clamp(36px, 4.5vw, 60px)', fontWeight: 900, color: '#fff',
                fontFamily: 'Montserrat', textTransform: 'uppercase',
                margin: 0, letterSpacing: '-3px'
              }}>Us.</h1>
              <div style={{
                position: 'absolute', bottom: '-5px', left: 0,
                width: '100%', height: '6px', backgroundColor: '#FE5203'
              }} />
            </div>
          </div>
        </div>
      </header>

      {/* Story Section */}
      <section className="stack-mobile" style={{
        padding: 'clamp(40px, 8vw, 130px) clamp(16px, 5vw, 100px)',
        display: 'flex', gap: 'clamp(24px, 4vw, 60px)',
        alignItems: 'flex-start'
      }}>
        <div style={{
          position: 'relative', flex: '0 0 auto',
          width: '100%', maxWidth: '547px', minHeight: 'clamp(250px, 30vw, 398px)',
          flexShrink: 0
        }}>
          <div style={{
            position: 'absolute', top: '-16px', left: '-16px',
            width: '96px', height: '96px',
            borderTop: '8px solid #FE5203', borderLeft: '8px solid #FE5203'
          }} />
          <div style={{
            width: '100%', height: '100%', minHeight: 'clamp(250px, 30vw, 398px)',
            border: '8px solid #0a0a0a', overflow: 'hidden'
          }}>
            <img
              src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/c3fe5b7e-e15e-4168-9b85-249e592c8a91.png"
              alt="Workshop facility"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
          <span style={{
            color: 'rgba(254, 82, 3, 1)', fontSize: 'clamp(12px, 1vw, 14px)',
            fontFamily: '"Montserrat", sans-serif', fontWeight: 700,
            lineHeight: '20px', letterSpacing: '1.4px', textTransform: 'uppercase'
          }}>Our Story</span>
          <h2 style={{
            color: 'rgba(10, 10, 10, 1)', fontSize: 'clamp(24px, 2.5vw, 36px)',
            fontFamily: '"Montserrat", sans-serif', fontWeight: 900,
            lineHeight: '1.2', textTransform: 'uppercase'
          }}>About AMN Tyres – Global Tyre Wholesale & Export Experts</h2>
          <p style={{
            color: 'rgba(75, 85, 99, 1)', fontSize: 'clamp(14px, 1.4vw, 20px)',
            fontFamily: '"Montserrat", sans-serif', fontWeight: 400,
            lineHeight: '1.5'
          }}>
            AMN Tyres is a leading wholesale supplier of part-worn tyres, old DOT tyres, and new tyres, delivering high-quality tyre solutions to businesses worldwide. With decades of experience and a strong global presence, we have established ourselves as a trusted partner in the international tyre trade.
          </p>
          <p style={{
            color: 'rgba(75, 85, 99, 1)', fontSize: 'clamp(14px, 1.4vw, 20px)',
            fontFamily: '"Montserrat", sans-serif', fontWeight: 400,
            lineHeight: '1.5'
          }}>
            Our journey began in 2006, when our CEO started trading tyres to generate additional income. Through dedication, market understanding, and consistent quality, AMN Tyres has grown into a global tyre export company, now supplying customers across Africa, Europe, Ukraine, North America, South America, Pakistan, Somalia, UK and UAE.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="stack-mobile" style={{
        padding: '0 clamp(16px, 5vw, 100px) clamp(60px, 8vw, 130px)',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'clamp(24px, 3vw, 40px)'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <h3 style={{
            color: '#FE5203', fontSize: 'clamp(24px, 2.5vw, 36px)',
            fontFamily: '"Montserrat", sans-serif', fontWeight: 900,
            lineHeight: '1.2', textTransform: 'uppercase', margin: 0
          }}>Our Mission</h3>
          <p style={{
            color: 'rgba(75, 85, 99, 1)', fontSize: 'clamp(16px, 1.6vw, 24px)',
            fontFamily: '"Montserrat", sans-serif', fontWeight: 400,
            lineHeight: '1.4'
          }}>
            To become the most reliable global supplier of wholesale tyres, delivering consistent quality, competitive pricing, and seamless logistics to businesses worldwide.
          </p>
          <img
            src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/dd14e226-ad48-499c-8c8c-61f43d6e9214.png"
            alt="Mission placeholder"
            style={{ width: '100%', height: 'auto', maxHeight: '522px', objectFit: 'cover', marginTop: '40px' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <img
            src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/da646b97-6bc8-4093-a30b-1651a158295e.jpg"
            alt="Vision placeholder"
            style={{ width: '100%', height: 'auto', maxHeight: '522px', objectFit: 'cover', marginBottom: '40px' }}
          />
          <h3 style={{
            color: '#FE5203', fontSize: 'clamp(24px, 2.5vw, 36px)',
            fontFamily: '"Montserrat", sans-serif', fontWeight: 900,
            lineHeight: '1.2', textTransform: 'uppercase', margin: 0
          }}>Our Vision</h3>
          <p style={{
            color: 'rgba(75, 85, 99, 1)', fontSize: 'clamp(16px, 1.6vw, 24px)',
            fontFamily: '"Montserrat", sans-serif', fontWeight: 400,
            lineHeight: '1.4'
          }}>
            To expand our footprint across new markets while maintaining our reputation as a trusted tyre export partner for businesses of all sizes.
          </p>
        </div>
      </section>

      {/* Expansion Section */}
      <section style={{ backgroundColor: '#fff', padding: 'clamp(40px, 6vw, 100px) clamp(16px, 5vw, 100px)' }}>
        <h2 style={{
          color: 'rgba(10, 10, 10, 1)', fontSize: 'clamp(24px, 3vw, 40px)',
          fontFamily: '"Montserrat", sans-serif', fontWeight: 900,
          lineHeight: '1.5', textAlign: 'center', textTransform: 'uppercase',
          marginBottom: 'clamp(32px, 5vw, 80px)'
        }}>
          Our Growth & Global Expansion
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(40px, 6vw, 100px)' }}>
          {[
            { title: 'United Kingdom (2010 – Scotland)', text: 'AMN Tyres established its strong operational base in the United Kingdom, particularly in Scotland, where we manage large-scale inventory and distribution. Today, we maintain a stock range of 25,000 tyres, ensuring consistent supply for bulk orders.' },
            { text: 'In 2013, we expanded our network across the UK, supplying tyres to major cities including Manchester, Liverpool, London, and Birmingham, building long-term partnerships with local businesses.' },
            { title: 'Africa – Our First Export Market', text: 'Africa marked the beginning of our international journey. Starting with exports to different countries of Africa, we overcame early challenges and built a strong distribution network. Today, we export up to 2 containers of tyres every month to Africa, making us a reliable supplier in the region.' },
            { title: 'North America Expansion', text: 'In 2009, AMN Tyres entered the North American market, where demand for European tyres was rapidly growing. We operated a branch in California between 2013 and 2015, strengthening our global footprint and market understanding.' },
            { title: 'United Arab Emirates – Strategic Growth', text: 'In 2019, we expanded into the UAE market, initially partnering with local companies and introducing truck tyres to our product line. Due to growing demand, we established our second branch in UAE in 2020, serving both wholesale and retail customers across the region.' }
          ].map((item, i) => (
            <div key={i}>
              {item.title && (
                <h2 style={{
                  color: 'rgba(10, 10, 10, 1)', fontSize: 'clamp(20px, 2.5vw, 36px)',
                  fontFamily: '"Montserrat", sans-serif', fontWeight: 900,
                  lineHeight: '1.3', textAlign: 'center', textTransform: 'uppercase'
                }}>{item.title}</h2>
              )}
              <p style={{
                color: 'rgba(75, 85, 99, 1)', fontSize: 'clamp(14px, 1.6vw, 24px)',
                fontFamily: '"Montserrat", sans-serif', fontWeight: 400,
                lineHeight: '1.5', textAlign: 'center',
                maxWidth: '998px', margin: '0 auto'
              }}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section style={{
        width: '100%', padding: 'clamp(20px, 3vw, 48px) clamp(16px, 3vw, 44px)',
        backgroundColor: 'rgba(238, 238, 238, 1)',
        borderTop: '4px solid #FE5203',
        display: 'flex', flexWrap: 'wrap', justifyContent: 'space-around',
        alignItems: 'center', boxSizing: 'border-box', gap: '24px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            color: '#FE5203', fontSize: 'clamp(36px, 4.5vw, 64px)',
            fontWeight: 900, fontFamily: 'Montserrat'
          }}>20+</div>
          <div style={{
            color: '#313131', fontSize: 'clamp(11px, 1vw, 14px)', fontWeight: 700,
            letterSpacing: '2.8px', textTransform: 'uppercase', fontFamily: 'Montserrat'
          }}>Years in market</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            color: '#FE5203', fontSize: 'clamp(36px, 4.5vw, 64px)',
            fontWeight: 900, fontFamily: 'Montserrat'
          }}>500,000+</div>
          <div style={{
            color: '#313131', fontSize: 'clamp(11px, 1vw, 14px)', fontWeight: 700,
            letterSpacing: '2.8px', textTransform: 'uppercase', fontFamily: 'Montserrat'
          }}>Tyres supplied</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            color: '#FE5203', fontSize: 'clamp(36px, 4.5vw, 64px)',
            fontWeight: 900, fontFamily: 'Montserrat'
          }}>10+</div>
          <div style={{
            color: '#313131', fontSize: 'clamp(11px, 1vw, 14px)', fontWeight: 700,
            letterSpacing: '2.8px', textTransform: 'uppercase', fontFamily: 'Montserrat'
          }}>Partner Brands</div>
        </div>
      </section>

      {/* Team Section */}
      <section style={{
        padding: 'clamp(40px, 6vw, 100px) clamp(16px, 5vw, 100px)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'clamp(32px, 4vw, 60px)'
      }}>
        <div style={{ textAlign: 'center', gap: '16px', display: 'flex', flexDirection: 'column' }}>
          <span style={{
            color: 'rgba(254, 82, 3, 1)', fontSize: 'clamp(12px, 1vw, 14px)',
            fontFamily: '"Montserrat", sans-serif', fontWeight: 700,
            letterSpacing: '2.8px', textTransform: 'uppercase'
          }}>Our People</span>
          <h2 style={{
            color: 'rgba(10, 10, 10, 1)', fontSize: 'clamp(32px, 4.5vw, 60px)',
            fontFamily: '"Montserrat", sans-serif', fontWeight: 900,
            lineHeight: '1.2', textTransform: 'uppercase', margin: 0,
            letterSpacing: '-3px'
          }}>
            Meet the Team.
          </h2>
        </div>

        <div style={{
          display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center'
        }}>
          {[
            {
              name: 'Suhail Butt', role: 'Chief Executive Officer',
              img: 'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/f91e9c0d-3077-4651-8ecd-2201c4e1fa83.jpg'
            },
            {
              name: 'Aman Butt', role: 'Managing Director',
              img: 'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/93f7959b-89b0-4811-af7e-565b6e761219.jpg'
            },
            {
              name: 'Anas Mahmood', role: 'Operation Manager',
              img: 'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/8c6f68fd-0a91-42e3-8418-c3bf1e481a26.png'
            },
            {
              name: 'Maran', role: 'Procurement Manager',
              img: 'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/adc4013a-7a0d-459a-ba02-f6be5d0f6413.png'
            }
          ].map((member, idx) => (
            <div
              key={idx}
              style={{
                width: 'clamp(180px, 20vw, 240px)',
                border: '1px solid #0a0a0a',
                position: 'relative', cursor: 'pointer'
              }}
              onMouseEnter={() => setHoveredMember(idx)}
              onMouseLeave={() => setHoveredMember(null)}
            >
              <div style={{ height: '238px', overflow: 'hidden', position: 'relative' }}>
                <img
                  src={member.img}
                  alt={member.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                  width: '100%', height: '100%', display: 'flex',
                  flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
                  padding: '32px', backgroundColor: 'rgba(10, 10, 10, 0.85)',
                  boxSizing: 'border-box', position: 'absolute', top: 0, left: 0,
                  transition: 'opacity 0.3s ease',
                  opacity: hoveredMember === idx ? 1 : 0
                }} />
              </div>
              <div style={{
                backgroundColor: '#0a0a0a', padding: '16px',
                display: 'flex', flexDirection: 'column', gap: '3px'
              }}>
                <span style={{
                  color: '#fff', fontSize: '15px', fontWeight: 900,
                  fontFamily: 'Montserrat', textTransform: 'uppercase'
                }}>{member.name}</span>
                <span style={{
                  color: '#FE5203', fontSize: '10px', fontWeight: 700,
                  letterSpacing: '1.1px', textTransform: 'uppercase', fontFamily: 'Montserrat'
                }}>{member.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brands Section */}
      <section style={{
        padding: 'clamp(40px, 6vw, 100px) clamp(16px, 3vw, 48px)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px'
      }}>
        <h2 style={{
          fontSize: 'clamp(36px, 5vw, 72px)', fontWeight: 800, color: '#1A1A1A',
          fontFamily: 'Montserrat', textTransform: 'uppercase',
          letterSpacing: '-3.6px', margin: 0, textAlign: 'center'
        }}>TYRE BRANDS</h2>
        <div style={{ display: 'flex', width: '100%', flexWrap: 'wrap' }}>
          {[
            'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/1a74fa59-df9c-4240-a0ea-93b332511d33.png',
            'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/40fd66c9-8ce2-4c93-b61f-b51b5f4c8ad6.png',
            'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/08d63362-8e83-4aea-b6ed-4bf6ac905338.png',
            'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/2a61bf53-c259-44cd-a3f7-96f43dde4970.png'
          ].map((src, i) => (
            <div key={i} style={brandFrameStyle}>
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
            <div key={i} style={brandFrameStyle}>
              <img src={src} alt="Brand" style={{ maxWidth: '80%', maxHeight: '60px', objectFit: 'contain' }} />
            </div>
          ))}
        </div>
        <div style={{ ...brandFrameStyle, width: '100%', maxWidth: '360px', flex: 'none' }}>
          <img
            src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/c60a0484-d874-4ab5-89c2-d8ea0ccbea28.png"
            alt="Michelin"
            style={{ maxWidth: '80%', maxHeight: '87px', objectFit: 'contain' }}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="stack-mobile" style={{
        width: '100%', minHeight: 'clamp(200px, 18vw, 280px)',
        backgroundColor: 'rgba(238, 238, 238, 1)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
        padding: 'clamp(24px, 3vw, 48px)'
      }}>
        <div style={{
          position: 'absolute', right: 0, top: 0,
          width: 'clamp(200px, 40vw, 576px)',
          height: '100%', backgroundColor: '#FE5203', zIndex: 0
        }} />
        <div className="stack-mobile" style={{
          width: '100%', maxWidth: '1280px', padding: '0 clamp(16px, 2vw, 32px)',
          zIndex: 1, display: 'flex',
          justifyContent: 'space-between', alignItems: 'center',
          gap: '24px'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{
              color: 'rgba(254, 82, 3, 1)', fontSize: 'clamp(12px, 1vw, 14px)',
              fontFamily: '"Montserrat", sans-serif', fontWeight: 700,
              letterSpacing: '4.2px', textTransform: 'uppercase'
            }}>
              Ready to work with us?
            </span>
            <h2 style={{
              color: 'rgba(10, 10, 10, 1)', fontSize: 'clamp(28px, 3.5vw, 52px)',
              fontFamily: '"Montserrat", sans-serif', fontWeight: 900,
              lineHeight: '1.2', textTransform: 'uppercase', margin: 0
            }}>
              Let&apos;s Get Started.
            </h2>
          </div>
          <div className="stack-mobile" style={{ display: 'flex', gap: '16px' }}>
            <a
              href="/contact"
              style={{
                padding: 'clamp(12px, 1.5vw, 20px) clamp(24px, 2.5vw, 40px)',
                backgroundColor: '#fff',
                color: '#FE5203', textDecoration: 'none', fontWeight: 900,
                fontSize: 'clamp(12px, 1vw, 14px)', fontFamily: 'Montserrat',
                textTransform: 'uppercase', letterSpacing: '1.4px',
                transition: 'transform 0.2s', whiteSpace: 'nowrap'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              Contact Us
            </a>
            <a
              href="/products"
              style={{
                padding: 'clamp(12px, 1.5vw, 20px) clamp(24px, 2.5vw, 40px)',
                border: '2px solid #fff',
                color: '#fff', textDecoration: 'none', fontWeight: 900,
                fontSize: 'clamp(12px, 1vw, 14px)', fontFamily: 'Montserrat',
                textTransform: 'uppercase', letterSpacing: '1.4px',
                transition: 'transform 0.2s', whiteSpace: 'nowrap'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              Our Products
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
