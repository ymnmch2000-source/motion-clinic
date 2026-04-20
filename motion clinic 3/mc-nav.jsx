
// Motion Clinic - Navigation Component
const NavBar = ({ page, setPage }) => {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'services', label: 'الخدمات' },
    { id: 'about', label: 'عن العيادة' },
    { id: 'booking', label: 'احجز موعد' },
    { id: 'contact', label: 'تواصل معنا' },
  ];

  const nav = {
    position: 'fixed', top: 0, right: 0, left: 0, zIndex: 1000,
    background: scrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
    boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none',
    backdropFilter: scrolled ? 'blur(12px)' : 'none',
    transition: 'all 0.3s ease',
    fontFamily: "'Cairo', sans-serif",
  };

  return (
    <nav style={nav}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }} onClick={() => { setPage('home'); window.scrollTo(0,0); }}>
          <img src="uploads/شعار.jpeg" alt="Motion Clinic" style={{ height: 52, width: 52, borderRadius: 10, objectFit: 'cover' }} />
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#1a2332', lineHeight: 1.2 }}>عيادة الحركة</div>
            <div style={{ fontSize: 11, color: '#22c55e', fontWeight: 600, letterSpacing: 1 }}>Motion Clinic</div>
          </div>
        </div>

        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }} className="desktop-nav">
          {links.map(l => (
            <button key={l.id} onClick={() => { setPage(l.id); window.scrollTo(0,0); setMenuOpen(false); }} style={{
              background: l.id === 'booking' ? '#22c55e' : 'transparent',
              color: l.id === 'booking' ? '#fff' : page === l.id ? '#22c55e' : scrolled ? '#1a2332' : '#1a2332',
              border: 'none', padding: '8px 16px', borderRadius: 8, cursor: 'pointer',
              fontSize: 14, fontWeight: 600, fontFamily: "'Cairo', sans-serif",
              transition: 'all 0.2s',
              boxShadow: l.id === 'booking' ? '0 4px 12px rgba(34,197,94,0.3)' : 'none',
            }}>{l.label}</button>
          ))}
        </div>

        {/* Mobile Menu */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 8 }} className="mobile-menu-btn">
          <div style={{ width: 24, height: 2, background: '#1a2332', marginBottom: 5, transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
          <div style={{ width: 24, height: 2, background: '#1a2332', marginBottom: 5, opacity: menuOpen ? 0 : 1 }} />
          <div style={{ width: 24, height: 2, background: '#1a2332', transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none', transition: 'all 0.3s' }} />
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div style={{ background: '#fff', borderTop: '1px solid #f0f0f0', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {links.map(l => (
            <button key={l.id} onClick={() => { setPage(l.id); window.scrollTo(0,0); setMenuOpen(false); }} style={{
              background: l.id === 'booking' ? '#22c55e' : page === l.id ? '#f0fdf4' : 'transparent',
              color: l.id === 'booking' ? '#fff' : page === l.id ? '#22c55e' : '#1a2332',
              border: 'none', padding: '12px 16px', borderRadius: 8, cursor: 'pointer',
              fontSize: 15, fontWeight: 600, fontFamily: "'Cairo', sans-serif", textAlign: 'right',
            }}>{l.label}</button>
          ))}
        </div>
      )}
    </nav>
  );
};

const WhatsAppBtn = () => (
  <a href="https://wa.me/963985088825?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%AD%D8%AC%D8%B2%20%D9%85%D9%88%D8%B9%D8%AF%20%D9%81%D9%8A%20%D8%B9%D9%8A%D8%A7%D8%AF%D8%A9%20%D8%A7%D9%84%D8%AD%D8%B1%D9%83%D8%A9%20%F0%9F%8C%BF" target="_blank" rel="noopener" style={{
    position: 'fixed', bottom: 28, left: 28, zIndex: 999,
    background: '#25d366', color: '#fff', width: 56, height: 56,
    borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 4px 20px rgba(37,211,102,0.45)', textDecoration: 'none',
    transition: 'transform 0.2s',
  }}
    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
  >
    <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  </a>
);

const Footer = ({ setPage }) => (
  <footer style={{ background: '#0f172a', color: '#e2e8f0', padding: '48px 24px 24px', fontFamily: "'Cairo', sans-serif" }}>
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 40, marginBottom: 40 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <img src="uploads/شعار.jpeg" alt="logo" style={{ height: 44, width: 44, borderRadius: 8, objectFit: 'cover' }} />
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>عيادة الحركة</div>
              <div style={{ fontSize: 11, color: '#22c55e', letterSpacing: 1 }}>Motion Clinic</div>
            </div>
          </div>
          <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.8 }}>عيادة متخصصة في العلاج الفيزيائي وإعادة التأهيل و متابعة الصحية . نؤمن بأن الحركة هي مفتاح الشفاء.</p>
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 16 }}>صفحات الموقع</div>
          {[['home','الرئيسية'],['services','الخدمات'],['about','عن العيادة'],['booking','احجز موعد'],['contact','تواصل معنا']].map(([id,label]) => (
            <div key={id} style={{ marginBottom: 8 }}>
              <button onClick={() => { setPage(id); window.scrollTo(0,0); }} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: 13, fontFamily: "'Cairo', sans-serif", padding: 0 }}>{label}</button>
            </div>
          ))}
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 16 }}>تواصل معنا</div>
          <div style={{ fontSize: 13, color: '#94a3b8', lineHeight: 2.2 }}>
            <div>📍 دمشق – تنظيم الاقزاز</div>
            <div>📞0985088825</div>
            <div>💬 واتساب متاح</div>
            <div>🕐 السبت – الخميس: 9ص –10م</div>
          </div>
        </div>
      </div>
      <div style={{ borderTop: '1px solid #1e293b', paddingTop: 20, textAlign: 'center', fontSize: 12, color: '#475569' }}>
        © 2025 عيادة الحركة – Motion Clinic | جميع الحقوق محفوظة
      </div>
    </div>
  </footer>
);

Object.assign(window, { NavBar, WhatsAppBtn, Footer });
