'use client';
import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/Button';
import { TyreSizeBadge } from '@/components/TyreSizeBadge';
import ProductEnquiryModal from '@/components/ProductEnquiryModal';

const passengerData = [
  { rim: 'R14', sizes: ['165/70 R14', '185/60 R14', '155/65 R14', '165/60 R14', '165/65 R14', '175/65 R14'] },
  { rim: 'R15', sizes: ['165/60 R15', '175/65 R15', '185/60 R15', '185/65 R15', '195/50 R15', '195/55 R15', '195/60 R15', '195/65 R15'] },
  { rim: 'R16', sizes: ['185/55 R16', '195/45 R16', '195/50 R16', '195/55 R16', '205/55 R16', '205/60 R16', '215/45 R16', '215/55 R16', '215/60 R16'] },
  { rim: 'R17', sizes: ['205/40 R17', '205/45 R17', '205/50 R17', '205/55 R17', '215/45 R17', '215/50 R17', '215/55 R17', '215/60 R17', '215/65 R17', '225/45 R17', '225/50 R17', '225/55 R17', '225/60 R17', '235/55 R17', '245/40 R17', '245/45 R17'] },
  { rim: 'R18', sizes: ['205/40 R18', '215/55 R18', '225/40 R18', '225/45 R18', '225/50 R18', '225/55 R18', '225/60 R18', '235/40 R18', '235/45 R18', '235/50 R18', '235/55 R18', '235/60 R18', '245/35 R18', '245/40 R18', '245/45 R18', '255/35 R18', '265/35 R18', '275/40 R18'] },
  { rim: 'R19', sizes: ['205/55 R19', '225/40 R19', '225/45 R19', '225/50 R19', '235/35 R19', '235/40 R19', '235/45 R19', '235/50 R19', '235/55 R19', '245/40 R19', '255/35 R19', '265/30 R19', '265/35 R19', '275/30 R19', '275/35 R19', '275/40 R19', '285/45 R19'] },
  { rim: 'R20', sizes: ['215/45 R20', '235/55 R20', '245/35 R20', '245/40 R20', '245/45 R20', '255/30 R20', '255/35 R20', '265/30 R20', '265/35 R20', '265/45 R20', '275/30 R20', '275/35 R20', '275/40 R20', '285/30 R20', '285/35 R20', '315/35 R20'] }
];

const vanData = [
  { rim: 'R15C', sizes: ['215/65 R15C', '195/70 R15C', '215/70 R15C', '225/70 R15C'] },
  { rim: 'R16C', sizes: ['205/65 R16C', '195/65 R16C', '225/65 R16C', '235/65 R16C', '185/75 R16C', '195/75 R16C', '205/75 R16C', '215/75 R16C', '225/75 R16C'] }
];

const truckData = [
  { rim: 'R22.5', sizes: ['315/80 R22.5', '385/65 R22.5', '385/55 R22.5', '315/70 R22.5', '13R22.5'] }
];

const agriData = [
  { rim: 'R34', sizes: ['480/70R34', '540/65R34', '600/65R34', '650/65R34'] },
  { rim: 'R36', sizes: ['620/70R36', '710/70R36'] },
  { rim: 'R38', sizes: ['710/70R38', '710/75R38'] },
  { rim: 'R42', sizes: ['710/70R42', '710/75R42', '800/70R42', '900/60R42'] }
];

const categoryData: Record<string, { data: typeof passengerData; title: string; img: string }> = {
  'Passenger Car Tyres': {
    data: passengerData,
    title: 'Passenger Tyres',
    img: 'https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/5303a60e-4ff2-4a30-b72c-ebc44187a7a1.jpg'
  },
  'Van Tyres': {
    data: vanData,
    title: 'Van Tyres',
    img: '/vantyres.png'
  },
  'Truck Tyres': {
    data: truckData,
    title: 'Truck Tyres',
    img: '/trucktyres.png'
  },
  'Agricultural Tyres': {
    data: agriData,
    title: 'Agricultural Tyres',
    img: '/agrityres.png'
  }
};

export default function ProductsPage() {
  const [selectedFilter, setSelectedFilter] = useState('Passenger Car Tyres');
  const [enquiryProduct, setEnquiryProduct] = useState<{ id: string; name: string; image?: string; badge?: string } | null>(null);

  const selectFilter = (filter: string) => {
    setSelectedFilter(filter);
  };

  const productInfo: Record<string, { id: string; name: string; image?: string; badge?: string }> = {
    'Passenger Car Tyres': { id: 'passenger', name: 'Passenger Tyres', image: categoryData['Passenger Car Tyres'].img, badge: 'Popular' },
    'Van Tyres': { id: 'van', name: 'Van Tyres', image: categoryData['Van Tyres'].img, badge: 'Commercial' },
    'Truck Tyres': { id: 'truck', name: 'Truck Tyres', image: categoryData['Truck Tyres'].img, badge: 'Heavy Duty' },
    'Agricultural Tyres': { id: 'agri', name: 'Agricultural Tyres', image: categoryData['Agricultural Tyres'].img, badge: 'Farm' },
  };

  return (
    <div className="page-wrapper" style={{ backgroundColor: '#FFFFFF', minHeight: '100vh' }}>
      <Navbar activePage="Products" />

      {/* Hero Section */}
      <section style={{
        width: '100%', minHeight: 'clamp(180px, 20vw, 280px)',
        position: 'relative', overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url("https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/d065c244-cf3c-4144-9bb7-b1bce3c67ccc.jpg")',
          backgroundSize: 'cover', backgroundPosition: 'center'
        }}>
          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.35)' }} />
        </div>
        <img
          src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/ee200cd9-ba40-4225-9e3c-252d7af7c77f.svg"
          alt="Mask"
          className="hide-tablet"
          style={{ position: 'absolute', right: 0, top: 0, height: '100%' }}
        />

        <div style={{
          maxWidth: '1240px', margin: '0 auto', height: '100%',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          padding: '0 clamp(16px, 5vw, 100px)',
          position: 'relative', zIndex: 2, minHeight: 'clamp(180px, 20vw, 280px)'
        }}>
          <span style={{
            color: '#FE5203', fontSize: 'clamp(12px, 1vw, 14px)',
            fontFamily: '"Montserrat", sans-serif',
            fontWeight: 700, letterSpacing: '1.4px', marginBottom: '8px'
          }}>EXPLORE OUR RANGE</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{
              color: '#FFFFFF', fontSize: 'clamp(32px, 4.5vw, 60px)',
              fontFamily: '"Montserrat", sans-serif', fontWeight: 300,
              textTransform: 'uppercase'
            }}>OUR</span>
            <div style={{ position: 'relative' }}>
              <span style={{
                color: '#FFFFFF', fontSize: 'clamp(32px, 4.5vw, 60px)',
                fontFamily: '"Montserrat", sans-serif', fontWeight: 900,
                textTransform: 'uppercase'
              }}> PRODUCTS.</span>
              <div style={{
                width: '100%', height: '4px', backgroundColor: '#FE5203',
                position: 'absolute', bottom: '-10px'
              }} />
            </div>
          </div>
          <div style={{
            marginTop: 'clamp(16px, 2.5vw, 36px)',
            backgroundColor: '#FE5203',
            display: 'inline-block', width: 'fit-content',
            padding: '7.5px 16px'
          }}>
            <span style={{
              color: '#FFFFFF', fontSize: 'clamp(10px, 0.9vw, 12px)',
              fontFamily: '"Montserrat", sans-serif', fontWeight: 700,
              textTransform: 'uppercase'
            }}>quality Products Available</span>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section style={{
        width: '100%', padding: 'clamp(16px, 2vw, 28px) clamp(16px, 3vw, 48px)',
        backgroundColor: '#EEEEEE',
        display: 'flex', justifyContent: 'center', alignItems: 'center'
      }}>
        <div className="stack-mobile" style={{
          width: '100%', maxWidth: '1280px', display: 'flex', alignItems: 'center',
          padding: '0', gap: 'clamp(12px, 2vw, 32px)'
        }}>
          <button style={{
            background: 'none', border: 'none',
            borderBottom: '2px solid #FE5203', paddingBottom: '4px',
            cursor: 'pointer', whiteSpace: 'nowrap'
          }}>
            <span style={{
              color: '#FE5203', fontSize: '10px',
              fontFamily: '"Montserrat", sans-serif', fontWeight: 700,
              textTransform: 'uppercase', letterSpacing: '1px'
            }}>Search by Vehicle</span>
          </button>

          <div style={{ flex: 1, position: 'relative', width: '100%' }}>
            <select style={{
              width: '100%', height: '44px', padding: '0 16px',
              backgroundColor: 'rgba(0,0,0,0.05)',
              border: '1px solid rgba(0,0,0,0.2)',
              fontSize: '14px', fontFamily: '"Montserrat", sans-serif',
              fontWeight: 500, appearance: 'none', cursor: 'pointer'
            }}>
              <option>Brand</option>
              <option>Michelin</option>
              <option>Bridgestone</option>
            </select>
            <img
              src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/43e1a0bd-7b27-4437-a379-4acf4b099d2c.svg"
              alt="icon"
              style={{ position: 'absolute', right: '16px', top: '16px', width: '12px' }}
            />
          </div>

          <Button style={{ width: '100%', maxWidth: '204px', height: '52px', backgroundColor: '#FE5203' }}>
            <span style={{
              color: '#FFFFFF', fontSize: '14px',
              fontFamily: '"Montserrat", sans-serif', fontWeight: 900,
              letterSpacing: '1.4px'
            }}>FIND TYRES →</span>
          </Button>
        </div>
      </section>

      {/* Main Catalog Area */}
      <div className="stack-mobile" style={{
        width: '100%', maxWidth: '1440px', margin: '0 auto', display: 'flex',
        padding: 'clamp(24px, 4vw, 64px) clamp(16px, 5vw, 100px)',
        gap: 'clamp(24px, 3vw, 48px)', position: 'relative'
      }}>
        {/* Sidebar Filters */}
        <aside style={{ width: '100%', maxWidth: '240px', flexShrink: 0 }}>
          <div style={{
            backgroundColor: '#1A1A1A', borderTop: '4px solid #FE5203',
            padding: '24px'
          }}>
            <h3 style={{
              color: '#FFFFFF', fontSize: '18px',
              fontFamily: '"Montserrat", sans-serif', fontWeight: 900,
              letterSpacing: '0.9px', margin: '0 0 32px 0'
            }}>FILTERS</h3>

            <div style={{ marginBottom: '24px' }}>
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', marginBottom: '16px'
              }}>
                <span style={{
                  color: '#FFFFFF', fontSize: '12px',
                  fontFamily: '"Montserrat", sans-serif', fontWeight: 900,
                  textTransform: 'uppercase'
                }}>Tyers type</span>
                <img
                  src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/74bff657-6120-4236-a527-1c8b8094229b.svg"
                  alt="Arrow"
                />
              </div>

              {['Passenger Car Tyres', 'Van Tyres', 'Truck Tyres', 'Agricultural Tyres'].map(filter => (
                <div
                  key={filter}
                  onClick={() => selectFilter(filter)}
                  style={{ display: 'flex', alignItems: 'center', padding: '6px 0', cursor: 'pointer' }}
                >
                  <div style={{
                    width: '16px', height: '16px',
                    borderRadius: '50%',
                    border: selectedFilter === filter ? '4px solid #FE5203' : '1px solid rgba(255,255,255,0.2)',
                    marginRight: '12px',
                    backgroundColor: selectedFilter === filter ? '#1A1A1A' : 'transparent',
                    transition: 'border 0.2s'
                  }} />
                  <span style={{
                    color: selectedFilter === filter ? '#FFFFFF' : '#9CA3AF',
                    fontSize: '12px', fontFamily: '"Montserrat", sans-serif', fontWeight: 500
                  }}>{filter}</span>
                </div>
              ))}
            </div>

            <Button
              onClick={() => setSelectedFilter('Passenger Car Tyres')}
              style={{ width: '100%', height: '39px', backgroundColor: '#FE5203', marginTop: '16px' }}
            >
              <span style={{
                color: '#FFFFFF', fontSize: '10px',
                fontFamily: '"Montserrat", sans-serif', fontWeight: 900,
                letterSpacing: '1px'
              }}>CLEAR FILTERS</span>
            </Button>
          </div>
        </aside>

        {/* Product Grid / List */}
        <main style={{ flex: 1, minWidth: 0 }}>
          {(() => {
            const info = categoryData[selectedFilter];
            if (!info) return null;
            return (
              <div style={{ marginBottom: '40px' }}>
                <h1 style={{
                  color: '#0A0A0A', fontSize: 'clamp(24px, 3vw, 40px)',
                  fontFamily: '"Montserrat", sans-serif', fontWeight: 900,
                  textTransform: 'uppercase', margin: '0 0 16px 0'
                }}>{info.title}</h1>
                <div className="stack-mobile" style={{ display: 'flex', gap: 'clamp(16px, 1.5vw, 24px)', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', flex: '0 0 auto', width: '100%', maxWidth: '454px' }}>
                    <img
                      src={info.img}
                      alt={info.title}
                      style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                    />
                    <Button onClick={() => setEnquiryProduct(productInfo[selectedFilter])} style={{
                      width: '100%', height: '77px', backgroundColor: '#FE5203', marginTop: '16px'
                    }}>
                      <span style={{
                        color: '#FFFFFF', fontSize: '18px',
                        fontFamily: '"Montserrat", sans-serif', fontWeight: 900,
                        letterSpacing: '1.8px'
                      }}>CONTACT</span>
                    </Button>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    {info.data.map(rimGroup => (
                      <div key={rimGroup.rim} style={{ marginBottom: '28px' }}>
                        <div style={{
                          display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px',
                          flexWrap: 'wrap'
                        }}>
                          <div style={{
                            width: '2px', height: '14px', backgroundColor: '#FE5203', borderRadius: '4px',
                            flexShrink: 0
                          }} />
                          <span style={{
                            color: '#000000', fontSize: 'clamp(13px, 1.1vw, 15.5px)',
                            fontFamily: '"Montserrat", sans-serif', fontWeight: 600
                          }}>{rimGroup.rim}</span>
                          <div style={{
                            flex: 1, height: '1px', backgroundColor: '#2A2A2A', opacity: 0.1,
                            minWidth: '20px'
                          }} />
                          <span style={{
                            color: '#4B5563', fontSize: '6px', fontFamily: '"Inter", sans-serif'
                          }}>{rimGroup.sizes.length} sizes</span>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {rimGroup.sizes.map(size => (
                            <TyreSizeBadge key={size} label={size} selected={size === '165/70 R14'} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}
        </main>
      </div>

      {/* Specialist CTA */}
      <section style={{
        width: '100%', padding: 'clamp(48px, 6vw, 96px) clamp(16px, 3vw, 48px)',
        backgroundColor: '#EEEEEE',
        position: 'relative', display: 'flex', justifyContent: 'center',
        alignItems: 'center', overflow: 'hidden'
      }}>
        <img
          src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/99520b19-9358-4e17-a9d6-731e47dd1b87.svg"
          alt="Mask"
          className="hide-tablet"
          style={{ position: 'absolute', right: 0, top: 0, height: '100%' }}
        />
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '672px' }}>
          <h2 style={{
            fontSize: 'clamp(24px, 2.5vw, 36px)',
            fontFamily: '"Montserrat", sans-serif',
            fontWeight: 900, color: '#000000', margin: '0 0 32px 0',
            letterSpacing: '-1.8px'
          }}>CAN'T FIND YOUR TYRE?</h2>
          <p style={{
            fontSize: 'clamp(14px, 1.2vw, 18px)',
            fontFamily: '"Montserrat", sans-serif',
            fontWeight: 300, color: '#393939', lineHeight: '1.5',
            marginBottom: '40px'
          }}>
            Our specialists can help you find the exact match for your vehicle and driving conditions. Reach out for a custom quote.
          </p>
          <Button style={{
            width: '100%', maxWidth: '290px', height: '60px',
            backgroundColor: '#FE5203', margin: '0 auto'
          }}>
            <span style={{
              color: '#FFFFFF', fontSize: '14px',
              fontFamily: '"Montserrat", sans-serif', fontWeight: 900,
              letterSpacing: '1.4px'
            }}>SEND AN ENQUIRY</span>
          </Button>
        </div>
      </section>

      <ProductEnquiryModal
        product={enquiryProduct}
        isOpen={!!enquiryProduct}
        onClose={() => setEnquiryProduct(null)}
      />

      <Footer />
    </div>
  );
}
