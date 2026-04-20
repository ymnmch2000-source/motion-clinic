
// Motion Clinic - Home Page
const HomePage = ({ setPage }) => {
  const [activeTestimonial, setActiveTestimonial] = React.useState(0);

  const services = [
    { icon: '🦴', title: 'العلاج الفيزيائي', desc: 'برامج علاجية متخصصة لتحسين الحركة وتخفيف الألم' },
    { icon: '🏃', title: 'التأهيل الرياضي', desc: 'إعادة تأهيل الرياضيين بعد الإصابات للعودة بأفضل أداء' },
    { icon: '🤲', title: 'العلاج اليدوي', desc: 'تقنيات يدوية متقدمة لعلاج اضطرابات العضلات والمفاصل' },
    { icon: '⚡', title: 'علاج الألم المزمن', desc: 'حلول فعّالة للألم المزمن بأحدث البروتوكولات العلاجية' },
    { icon: '🍃', title: 'الحجامة', desc: 'علاج بالحجامة لتحسين الدورة الدموية وتخفيف التوتر' },
    { icon: '🥗', title: 'التغذية العلاجية', desc: 'خطط غذائية متخصصة تدعم رحلة التعافي والشفاء' },
  ];

  const whyUs = [
    { icon: '📋', title: 'خطط علاج مخصصة', desc: 'كل مريض يحصل على بروتوكول علاجي مصمم خصيصاً لحالته' },
    { icon: '🔬', title: 'أجهزة حديثة', desc: 'نستخدم أحدث معدات العلاج الفيزيائي والتشخيص' },
    { icon: '📊', title: 'تحليل InBody', desc: 'تحليل دقيق لتركيبة الجسم لوضع خطة علاجية مثالية' },
    { icon: '✅', title: 'نتائج سريعة', desc: 'نتائج ملموسة منذ الجلسات الأولى مع متابعة مستمرة' },
  ];

  const testimonials = [
    { name: 'أحمد السعيد', role: 'رياضي محترف', text: 'بعد إصابة في الركبة ظننت أن مسيرتي انتهت، لكن فريق عيادة الحركة أعادني للملعب في وقت قياسي. شكراً جزيلاً!', stars: 5 },
    { name: 'سارة المحمد', role: 'موظفة', text: 'كنت أعاني من ألم مزمن في الظهر لسنوات. بعد جلسات العلاج الفيزيائي تحسنت حالتي بشكل كبير جداً.', stars: 5 },
    { name: 'خالد العلي', role: 'مدرّب رياضي', text: 'تحليل InBody والخطة الغذائية غيّرا حياتي. الفريق محترف جداً والنتائج تفوق التوقعات.', stars: 5 },
  ];

  React.useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ fontFamily: "'Cairo', sans-serif", direction: 'rtl' }}>
      {/* Hero */}
      <section style={{
        minHeight: '100vh', background: 'linear-gradient(135deg, #0f172a 0%, #1a2e1a 60%, #0f172a 100%)',
        display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: 72,
      }}>
        {/* BG decorations */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', top: '10%', right: '-5%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,197,94,0.12) 0%, transparent 70%)' }} />
          <div style={{ position: 'absolute', bottom: '5%', left: '-10%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)' }} />
          {/* grid lines */}
          <svg style={{ position:'absolute', inset: 0, width:'100%', height:'100%', opacity: 0.04 }}>
            <defs><pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="#22c55e" strokeWidth="1"/></pattern></defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px', width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', padding: '6px 16px', borderRadius: 100, marginBottom: 24 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', display: 'inline-block', animation: 'pulse 2s infinite' }} />
              <span style={{ fontSize: 13, color: '#22c55e', fontWeight: 600 }}>عيادة الحركة — دمشق</span>
            </div>
            <h1 style={{ fontSize: 'clamp(36px, 5vw, 68px)', fontWeight: 900, color: '#fff', lineHeight: 1.2, margin: '0 0 16px' }}>
              تحرّك<br/><span style={{ color: '#22c55e' }}>بدون ألم</span>
            </h1>
            <p style={{ fontSize: 18, color: '#94a3b8', lineHeight: 1.8, marginBottom: 36, maxWidth: 460 }}>
              عيادة متخصصة في العلاج الفيزيائي وإعادة التأهيل الرياضي. نقدم خطط علاج مخصصة بأحدث الأجهزة لنعيدك إلى حياتك الكاملة.
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <button onClick={() => { setPage('booking'); window.scrollTo(0,0); }} style={{
                background: '#22c55e', color: '#fff', border: 'none', padding: '14px 32px',
                borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: 'pointer', fontFamily: "'Cairo', sans-serif",
                boxShadow: '0 8px 24px rgba(34,197,94,0.4)', transition: 'all 0.2s',
              }} onMouseEnter={e=>{e.target.style.transform='translateY(-2px)';e.target.style.boxShadow='0 12px 32px rgba(34,197,94,0.5)'}}
                onMouseLeave={e=>{e.target.style.transform='none';e.target.style.boxShadow='0 8px 24px rgba(34,197,94,0.4)'}}>
                احجز موعدك الآن ←
              </button>
              <button onClick={() => { setPage('services'); window.scrollTo(0,0); }} style={{
                background: 'transparent', color: '#e2e8f0', border: '1px solid rgba(255,255,255,0.2)', padding: '14px 32px',
                borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: 'pointer', fontFamily: "'Cairo', sans-serif", transition: 'all 0.2s',
              }} onMouseEnter={e=>{e.target.style.borderColor='rgba(34,197,94,0.6)';e.target.style.color='#22c55e'}}
                onMouseLeave={e=>{e.target.style.borderColor='rgba(255,255,255,0.2)';e.target.style.color='#e2e8f0'}}>
                استعرض خدماتنا
              </button>
            </div>
            {/* Stats */}
            <div style={{ display: 'flex', gap: 32, marginTop: 48 }}>
              {[['500+','مريض'],['8','خدمات'],['100%','رضا']].map(([n,l]) => (
                <div key={l}>
                  <div style={{ fontSize: 28, fontWeight: 900, color: '#22c55e' }}>{n}</div>
                  <div style={{ fontSize: 13, color: '#64748b' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Hero visual */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <div style={{ width: 340, height: 340, borderRadius: '50%', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 260, height: 260, borderRadius: '50%', background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src="uploads/شعار.jpeg" alt="Motion Clinic" style={{ width: 200, height: 200, objectFit: 'cover', borderRadius: '50%', border: '4px solid rgba(34,197,94,0.4)' }} />
                </div>
              </div>
              {/* Floating badges */}
              {[
                { text: 'علاج فيزيائي', top: '5%', right: '-10%', delay: '0s' },
                { text: 'تأهيل رياضي', bottom: '15%', right: '-15%', delay: '0.5s' },
                { text: 'متابعة مستمرة', top: '20%', left: '-15%', delay: '1s' },
              ].map(b => (
                <div key={b.text} style={{
                  position: 'absolute', ...b, background: '#fff', padding: '8px 16px', borderRadius: 10,
                  fontSize: 12, fontWeight: 700, color: '#1a2332', boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                  animation: `float 3s ease-in-out infinite`, animationDelay: b.delay, whiteSpace: 'nowrap',
                }}>
                  <span style={{ color: '#22c55e' }}>✦ </span>{b.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section style={{ padding: '80px 24px', background: '#f8fafb' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ fontSize: 13, color: '#22c55e', fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>خدماتنا</div>
            <h2 style={{ fontSize: 36, fontWeight: 900, color: '#1a2332', margin: 0 }}>نقدم لك الحل الأمثل</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {services.map((s, i) => (
              <div key={i} style={{
                background: '#fff', borderRadius: 16, padding: '28px 24px',
                border: '1px solid #e8f5e9', transition: 'all 0.3s', cursor: 'pointer',
                boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
              }}
                onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='0 12px 32px rgba(34,197,94,0.15)';e.currentTarget.style.borderColor='#22c55e'}}
                onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='0 2px 12px rgba(0,0,0,0.04)';e.currentTarget.style.borderColor='#e8f5e9'}}
              >
                <div style={{ fontSize: 32, marginBottom: 12 }}>{s.icon}</div>
                <div style={{ fontSize: 17, fontWeight: 800, color: '#1a2332', marginBottom: 8 }}>{s.title}</div>
                <div style={{ fontSize: 13, color: '#64748b', lineHeight: 1.7 }}>{s.desc}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <button onClick={() => { setPage('services'); window.scrollTo(0,0); }} style={{
              background: 'transparent', color: '#22c55e', border: '2px solid #22c55e',
              padding: '12px 32px', borderRadius: 10, fontSize: 15, fontWeight: 700,
              cursor: 'pointer', fontFamily: "'Cairo', sans-serif", transition: 'all 0.2s',
            }} onMouseEnter={e=>{e.target.style.background='#22c55e';e.target.style.color='#fff'}}
              onMouseLeave={e=>{e.target.style.background='transparent';e.target.style.color='#22c55e'}}>
              عرض كل الخدمات
            </button>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section style={{ padding: '80px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 13, color: '#22c55e', fontWeight: 700, letterSpacing: 2, marginBottom: 8 }}>لماذا نحن؟</div>
            <h2 style={{ fontSize: 34, fontWeight: 900, color: '#1a2332', marginBottom: 16 }}>عيادة تختلف عن الجميع</h2>
            <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.9, marginBottom: 32 }}>
              نجمع بين الخبرة الطبية المتخصصة والتقنيات الحديثة لنقدم لك رحلة علاجية متكاملة. لأن صحتك تستحق الأفضل.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              {whyUs.map((w, i) => (
                <div key={i} style={{ background: '#f8fafb', borderRadius: 12, padding: '20px 16px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{w.icon}</div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: '#1a2332', marginBottom: 4 }}>{w.title}</div>
                  <div style={{ fontSize: 12, color: '#64748b', lineHeight: 1.6 }}>{w.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #0f172a, #1a2e1a)', borderRadius: 24, padding: 40, color: '#fff' }}>
            <div style={{ fontSize: 15, color: '#22c55e', fontWeight: 700, marginBottom: 16 }}>ساعات العمل</div>
            {[
              ['السبت – الأربعاء', '9:00 ص – 10:00 م'],
              ['الخميس', '9:00 ص – 10:00 م'],
              ['الجمعة', 'مغلق'],
            ].map(([day, time]) => (
              <div key={day} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.1)', fontSize: 14 }}>
                <span style={{ color: '#94a3b8' }}>{day}</span>
                <span style={{ color: time === 'مغلق' ? '#ef4444' : '#22c55e', fontWeight: 700 }}>{time}</span>
              </div>
            ))}
            <button onClick={() => { setPage('booking'); window.scrollTo(0,0); }} style={{
              width: '100%', marginTop: 24, background: '#22c55e', color: '#fff', border: 'none',
              padding: '14px', borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer',
              fontFamily: "'Cairo', sans-serif", boxShadow: '0 8px 20px rgba(34,197,94,0.3)',
            }}>احجز موعدك الآن</button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '80px 24px', background: '#f8fafb' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: 13, color: '#22c55e', fontWeight: 700, letterSpacing: 2, marginBottom: 8 }}>آراء مرضانا</div>
          <h2 style={{ fontSize: 34, fontWeight: 900, color: '#1a2332', marginBottom: 48 }}>يثقون بنا ويشاركون تجاربهم</h2>
          <div style={{ background: '#fff', borderRadius: 20, padding: '40px 48px', boxShadow: '0 4px 32px rgba(0,0,0,0.08)', minHeight: 180 }}>
            <div style={{ fontSize: 40, color: '#22c55e', marginBottom: 16 }}>❝</div>
            <p style={{ fontSize: 16, color: '#374151', lineHeight: 1.9, marginBottom: 24 }}>{testimonials[activeTestimonial].text}</p>
            <div style={{ fontSize: 18, color: '#fbbf24' }}>{'★'.repeat(testimonials[activeTestimonial].stars)}</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#1a2332', marginTop: 12 }}>{testimonials[activeTestimonial].name}</div>
            <div style={{ fontSize: 12, color: '#94a3b8' }}>{testimonials[activeTestimonial].role}</div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 20 }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActiveTestimonial(i)} style={{
                width: i === activeTestimonial ? 24 : 8, height: 8, borderRadius: 4,
                background: i === activeTestimonial ? '#22c55e' : '#d1d5db', border: 'none', cursor: 'pointer', transition: 'all 0.3s', padding: 0,
              }} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, #0f172a 0%, #1a2e1a 100%)', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 style={{ fontSize: 36, fontWeight: 900, color: '#fff', marginBottom: 16 }}>جاهز للبدء؟</h2>
          <p style={{ fontSize: 16, color: '#94a3b8', marginBottom: 32, lineHeight: 1.8 }}>احجز موعدك الأول اليوم ولتبدأ رحلة تعافيك مع فريقنا المتخصص</p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => { setPage('booking'); window.scrollTo(0,0); }} style={{
              background: '#22c55e', color: '#fff', border: 'none', padding: '14px 36px',
              borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: 'pointer', fontFamily: "'Cairo', sans-serif",
              boxShadow: '0 8px 24px rgba(34,197,94,0.4)',
            }}>احجز الآن</button>
            <a href="https://wa.me/963985088825?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%AD%D8%AC%D8%B2%20%D9%85%D9%88%D8%B9%D8%AF%20%D9%81%D9%8A%20%D8%B9%D9%8A%D8%A7%D8%AF%D8%A9%20%D8%A7%D9%84%D8%AD%D8%B1%D9%83%D8%A9%20%F0%9F%8C%BF" style={{
              background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.3)', padding: '14px 36px',
              borderRadius: 12, fontSize: 16, fontWeight: 700, textDecoration: 'none', display: 'inline-block',
            }}>تواصل عبر واتساب</a>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @media(max-width:768px){
          .desktop-nav{display:none!important}
          .mobile-menu-btn{display:block!important}
        }
      `}</style>
    </div>
  );
};

Object.assign(window, { HomePage });
