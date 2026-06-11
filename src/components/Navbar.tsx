'use client';
import { useState } from 'react';
import Link from 'next/link';

const buttonHoverEffect = (e: React.MouseEvent<HTMLButtonElement>) => {
  e.currentTarget.style.filter = 'brightness(1.1)';
  e.currentTarget.style.transform = 'translateY(-1px)';
};

const buttonResetEffect = (e: React.MouseEvent<HTMLButtonElement>) => {
  e.currentTarget.style.filter = 'brightness(1)';
  e.currentTarget.style.transform = 'translateY(0)';
};

export const Navbar = ({ activePage }: { activePage?: string }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = ['Home', 'About Us', 'Products', 'Contact us'];
  const getHref = (item: string) => {
    if (item === 'Home') return '/';
    return `/${item.toLowerCase().replace(' ', '')}`;
  };

  return (
    <header
      style={{
        width: '100%',
        height: '100px',
        backgroundColor: 'rgba(0, 0, 0, 1)',
        boxSizing: 'border-box',
        overflow: 'visible',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 100px'
      }}
    >
      <Link href="/">
        <img
          src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/1329d0dd-d989-40f0-9474-367daf21cbd1.png"
          alt="AMN Tyres Logo"
          style={{
            height: '80px',
            width: 'auto',
            objectFit: 'contain',
            cursor: 'pointer'
          }}
        />
      </Link>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span /><span />
      </button>

      <nav
        className={`nav-links ${menuOpen ? 'open' : ''}`}
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '24px'
        }}
      >
        {navItems.map((item) => {
          const isActive = item.toLowerCase() === (activePage || '').toLowerCase() ||
            (activePage === '' && item === 'Home');
          return (
            <Link
              key={item}
              href={getHref(item)}
              onClick={() => setMenuOpen(false)}
              style={{
                color: isActive ? 'rgba(255, 255, 255, 1)' : 'rgba(156, 163, 175, 1)',
                textDecoration: 'none',
                fontSize: '13px',
                fontFamily: '"Montserrat", sans-serif',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                transition: 'color 0.2s'
              }}
              onMouseEnter={e => { e.currentTarget.style.color = '#FE5203'; }}
              onMouseLeave={e => { e.currentTarget.style.color = isActive ? '#FFF' : '#9CA3AF'; }}
            >
              {item}
            </Link>
          );
        })}
      </nav>

      <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <button
          style={{
            width: '130px',
            height: '44px',
            backgroundColor: 'rgba(254, 82, 3, 1)',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            transition: 'all 0.2s'
          }}
          onMouseEnter={buttonHoverEffect}
          onMouseLeave={buttonResetEffect}
        >
          <span
            style={{
              color: 'rgba(255, 255, 255, 1)',
              fontSize: '11px',
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.7px'
            }}
          >
            Get Quote
          </span>
        </button>

        <div
          className="hide-mobile"
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '2px 12px',
            gap: '4px',
            border: '1px solid white',
            cursor: 'pointer'
          }}
        >
          <span
            style={{
              color: 'white',
              fontSize: '12px',
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 700,
              textTransform: 'uppercase'
            }}
          >
            Eng
          </span>
          <img
            src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/ea269664-84c4-4732-b36a-4d2b1d8be61e.svg"
            alt="Dropdown"
            style={{ width: '16px', height: '16px' }}
          />
        </div>
      </div>
    </header>
  );
};
