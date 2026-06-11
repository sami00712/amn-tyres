import Link from 'next/link';

export const Footer = () => (
  <footer
    style={{
      width: '100%',
      backgroundColor: '#1A1A1A',
      color: '#FFFFFF',
      position: 'relative',
      overflow: 'hidden'
    }}
  >
    <div
      style={{
        padding: '40px 20px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '30px',
        maxWidth: '1440px',
        margin: '0 auto'
      }}
    >
      {/* Brand Info */}
      <div>
        <img
          src="https://storage.googleapis.com/storage.magicpath.ai/user/412806506518560768/figma-assets/ea281e46-201a-44dc-9726-28fa344c6be2.svg"
          alt="Footer Logo"
          style={{ width: '140px', marginBottom: '20px' }}
        />
        <p
          style={{
            color: '#9CA3AF',
            fontSize: '14px',
            fontFamily: 'Montserrat',
            lineHeight: '22.8px',
            letterSpacing: '1.4px',
            margin: 0
          }}
        >
          AMN Tyres is a leading European-based tyre wholesaler, specializing in the
          supply and global distribution of high-quality tyres.
        </p>
        <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
          {['', '', ''].map((symbol, idx) => (
            <a
              key={idx}
              href="#"
              style={{
                width: '40px',
                height: '40px',
                backgroundColor: '#0D0D0D',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                textDecoration: 'none',
                color: 'white',
                fontSize: '18px',
                fontFamily: '"Font Awesome 5 Brands"',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#FE5203'; }}
            >
              {symbol}
            </a>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <FooterColumn title="Quick Links">
        <FooterLink href="#">About Us</FooterLink>
        <FooterLink href="#">Products</FooterLink>
        <FooterLink href="#">Contact Us</FooterLink>
        <li>
          <a
            href="#"
            style={{
              color: '#FF4E00',
              textDecoration: 'underline',
              fontSize: '13px',
              fontWeight: 700,
              fontFamily: 'Montserrat',
              textTransform: 'uppercase',
              letterSpacing: '1.4px'
            }}
          >
            Get a quote
          </a>
        </li>
      </FooterColumn>

      {/* Brands */}
      <FooterColumn title="Brands">
        {['Michelin', 'Bridgestone', 'Pirelli', 'Goodyear', 'Dunlop'].map((brand, i) => (
          <li key={i}>
            <span
              style={{
                color: '#9CA3AF',
                fontSize: '13px',
                fontWeight: 700,
                fontFamily: 'Montserrat',
                textTransform: 'uppercase',
                letterSpacing: '1.4px'
              }}
            >
              {brand}
            </span>
          </li>
        ))}
      </FooterColumn>

      {/* Legal */}
      <FooterColumn title="Legal">
        <FooterLink href="#">Terms and conditions</FooterLink>
        <FooterLink href="#">Privacy Policy</FooterLink>
      </FooterColumn>

      {/* Contact */}
      <FooterColumn title="Contact">
        <FooterContactItem icon="" text="Hronětice 55, Kostomlaty nad Labem" />
        <FooterContactItem icon="" text="+420 774 449 638" />
        <FooterContactItem icon="" text="info@amngrouptyres.com" />
      </FooterColumn>
    </div>

    <div
      style={{
        width: '100%',
        padding: '20px',
        backgroundColor: '#0D0D0D',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box'
      }}
    >
      <span
        style={{
          color: '#6B7280',
          fontSize: '11px',
          fontWeight: 700,
          fontFamily: 'Montserrat',
          textTransform: 'uppercase',
          letterSpacing: '1.2px',
          textAlign: 'center'
        }}
      >
        © 2026 AMN Group TYRES. ALL RIGHTS RESERVED.
      </span>
    </div>
  </footer>
);

const FooterColumn = ({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div
    style={{
      borderTop: '4px solid #FE5203',
      paddingTop: '20px'
    }}
  >
    <h4
      style={{
        fontSize: '16px',
        fontWeight: 900,
        color: 'white',
        fontFamily: 'Montserrat',
        textTransform: 'uppercase',
        marginBottom: '20px',
        letterSpacing: '1.8px',
        margin: '0 0 20px 0'
      }}
    >
      {title}
    </h4>
    <ul
      style={{
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}
    >
      {children}
    </ul>
  </div>
);

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <li>
    <Link
      href={href}
      style={{
        color: '#9CA3AF',
        textDecoration: 'none',
        fontSize: '13px',
        fontWeight: 700,
        fontFamily: 'Montserrat',
        textTransform: 'uppercase',
        letterSpacing: '1.4px'
      }}
    >
      {children}
    </Link>
  </li>
);

const FooterContactItem = ({ icon, text }: { icon: string; text: string }) => (
  <li
    style={{
      display: 'flex',
      gap: '12px',
      color: '#9CA3AF',
      fontSize: '13px',
      fontWeight: 700,
      fontFamily: 'Montserrat',
      textTransform: 'uppercase',
      letterSpacing: '1.4px'
    }}
  >
    <span
      style={{
        color: '#FE5203',
        fontSize: '13px',
        fontFamily: '"Font Awesome 5 Free"',
        fontWeight: 900,
        flexShrink: 0
      }}
    >
      {icon}
    </span>
    <span>{text}</span>
  </li>
);
