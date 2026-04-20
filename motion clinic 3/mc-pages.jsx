
// Motion Clinic - All Pages

const ServicesPage = ({ setPage }) => {
  const services = [
    { icon: '🦴', title: 'العلاج الفيزيائي', desc: 'برامج علاجية متخصصة تعتمد على التمارين العلاجية، العلاج الحراري، والعلاج الكهربائي، بهدف تحسين الوظائف الحركية، تخفيف الألم، وتسريع التعافي.', features: ['تمارين علاجية مخصصة','علاج حراري وكهربائي','تحسين الوظائف الحركية','تسريع التعافي'] },
    { icon: '🏃', title: 'إعادة التأهيل الرياضي', desc: 'خطط تأهيل مخصصة للرياضيين بعد الإصابات، تركز على استعادة القوة، التوازن، والعودة الآمنة والسريعة للنشاط الرياضي.', features: ['استعادة القوة والتوازن','بروتوكول تعافي مخصص','عودة آمنة للرياضة','تقييم الإصابة'] },
    { icon: '🔩', title: 'علاج آلام العمود الفقري', desc: 'تشخيص وعلاج مشاكل الرقبة وأسفل الظهر والانزلاقات الغضروفية باستخدام تقنيات حديثة وتمارين تصحيحية فعالة.', features: ['علاج الرقبة والظهر','الانزلاقات الغضروفية','تقنيات حديثة','تمارين تصحيحية'] },
    { icon: '🔧', title: 'التأهيل بعد العمليات الجراحية', desc: 'برامج إعادة تأهيل دقيقة بعد العمليات (مثل الرباط الصليبي، الكسور، جراحات العمود الفقري) لضمان استعادة الوظيفة بأفضل شكل ممكن.', features: ['رباط صليبي وكسور','جراحات العمود الفقري','استعادة الوظيفة الكاملة','متابعة مرحلية'] },
    { icon: '🧍', title: 'تصحيح القوام', desc: 'تحليل شامل لوضعية الجسم وتصميم برنامج علاجي لتصحيح الانحناءات، تقليل الضغط على المفاصل، وتحسين المظهر العام.', features: ['تحليل وضعية الجسم','تصحيح الانحناءات','تقليل الضغط على المفاصل','Posture Correction'] },
    { icon: '🤲', title: 'العلاج اليدوي', desc: 'تقنيات متقدمة باستخدام اليد لتحريك المفاصل والأنسجة، تقليل التشنجات، وتحسين المرونة والحركة.', features: ['تحريك المفاصل','تقليل التشنجات','تحسين المرونة','Manual Therapy'] },
    { icon: '📍', title: 'العلاج بالإبر الجافة', desc: 'تقنية فعالة لتحرير نقاط الألم العضلية (Trigger Points) وتخفيف الشد العضلي بشكل سريع.', features: ['تحرير نقاط الألم','تخفيف الشد العضلي','نتائج سريعة','Dry Needling'] },
    { icon: '🍃', title: 'العلاج بالحجامة', desc: 'تحفيز الدورة الدموية وتخفيف الألم العضلي باستخدام تقنيات الحجامة الحديثة ضمن بيئة طبية آمنة.', features: ['حجامة جافة ورطبة','تحفيز الدورة الدموية','تخفيف الألم العضلي','بيئة طبية آمنة'] },
    { icon: '⚡', title: 'العلاج بالأجهزة المتقدمة', desc: 'استخدام أجهزة حديثة مثل الموجات فوق الصوتية، التيارات الكهربائية، وأجهزة التحفيز العضلي لتسريع الشفاء وتحسين النتائج.', features: ['موجات فوق صوتية','تيارات كهربائية','تحفيز عضلي','تسريع الشفاء'] },
    { icon: '🏋️', title: 'برامج إنقاص الوزن والتأهيل البدني', desc: 'خطط متكاملة تجمع بين التمارين العلاجية والتدريب البدني لتحسين اللياقة، تقليل الوزن، ودعم صحة المفاصل.', features: ['تمارين علاجية وبدنية','إنقاص الوزن','تحسين اللياقة','دعم صحة المفاصل'] },
    { icon: '🏠', title: 'جلسات علاج منزلي', desc: 'تقديم خدمات العلاج الفيزيائي في المنزل للحالات التي تحتاج رعاية خاصة أو صعوبة في التنقل.', features: ['رعاية خاصة في المنزل','للحالات صعبة التنقل','متابعة مستمرة','مرونة في المواعيد'] },
    { icon: '🔍', title: 'تقييم شامل للحالة', desc: 'فحص دقيق باستخدام اختبارات وظيفية لتحديد سبب المشكلة ووضع خطة علاجية مخصصة مبنية على الأدلة العلمية.', features: ['اختبارات وظيفية','تشخيص دقيق','خطة علاجية مخصصة','مبنية على الأدلة'] },
    { icon: '🌐', title: 'الاستشارات الأونلاين', desc: 'جلسات تقييم ومتابعة عن بُعد عبر الفيديو، تشمل تحليل الحالة، خطة علاجية مخصصة، ومتابعة التقدم وتصحيح التمارين أينما كنت.', features: ['جلسات فيديو','تحليل الحالة عن بُعد','خطة علاجية أونلاين','متابعة وتصحيح التمارين'] },
  ];

  return (
    <div style={{ fontFamily: "'Cairo', sans-serif", direction: 'rtl', paddingTop: 72 }}>
      <div style={{ background: 'linear-gradient(135deg, #0f172a, #1a2e1a)', padding: '64px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: 13, color: '#22c55e', fontWeight: 700, letterSpacing: 2, marginBottom: 8 }}>ما نقدمه</div>
        <h1 style={{ fontSize: 42, fontWeight: 900, color: '#fff', margin: '0 0 16px' }}>خدماتنا العلاجية</h1>
        <p style={{ fontSize: 16, color: '#94a3b8', maxWidth: 500, margin: '0 auto' }}>نقدم باقة متكاملة من الخدمات الطبية المتخصصة لضمان أفضل نتائج علاجية</p>
      </div>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28 }}>
          {services.map((s, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 20, border: '1px solid #e8f5e9', overflow: 'hidden', transition: 'all 0.3s', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 12px 36px rgba(34,197,94,0.15)'; e.currentTarget.style.borderColor = '#22c55e'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)'; e.currentTarget.style.borderColor = '#e8f5e9'; }}>
              <div style={{ padding: '28px 24px 20px', borderBottom: '1px solid #f0f0f0' }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{s.icon}</div>
                <h3 style={{ fontSize: 19, fontWeight: 800, color: '#1a2332', margin: '0 0 10px' }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.8, margin: 0 }}>{s.desc}</p>
              </div>
              <div style={{ padding: '16px 24px' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#22c55e', letterSpacing: 1, marginBottom: 10 }}>ما يشمله:</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {s.features.map((f, j) => (
                    <span key={j} style={{ background: '#f0fdf4', color: '#16a34a', fontSize: 11, fontWeight: 600, padding: '4px 10px', borderRadius: 20, border: '1px solid #bbf7d0' }}>{f}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ background: '#f8fafb', padding: '60px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 900, color: '#1a2332', marginBottom: 12 }}>هل تحتاج استشارة؟</h2>
        <p style={{ fontSize: 15, color: '#64748b', marginBottom: 28 }}>تواصل معنا الآن لتحديد الخدمة المناسبة لحالتك</p>
        <button onClick={() => { setPage('booking'); window.scrollTo(0, 0); }} style={{ background: '#22c55e', color: '#fff', border: 'none', padding: '14px 36px', borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: 'pointer', fontFamily: "'Cairo', sans-serif", boxShadow: '0 8px 24px rgba(34,197,94,0.3)' }}>احجز استشارتك الآن</button>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────

const AboutPage = () => {
  const values = [
    { icon: '💡', title: 'الابتكار', desc: 'نواكب أحدث المستجدات في مجال الحياة الصحية' },
    { icon: '🤝', title: 'الثقة', desc: 'نبني علاقة شفافة وموثوقة مع كل مراجعينا' },
    { icon: '🎯', title: 'التميّز', desc: 'نسعى دائماً لتقديم أعلى مستويات الجودة' },
    { icon: '❤️', title: 'الرعاية', desc: 'نهتم زائرينا ككل لأن شفاءه هو هدفنا الأول' },
  ];
  return (
    <div style={{ fontFamily: "'Cairo', sans-serif", direction: 'rtl', paddingTop: 72 }}>
      <div style={{ background: 'linear-gradient(135deg, #0f172a, #1a2e1a)', padding: '64px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: 13, color: '#22c55e', fontWeight: 700, letterSpacing: 2, marginBottom: 8 }}>من نحن</div>
        <h1 style={{ fontSize: 42, fontWeight: 900, color: '#fff', margin: '0 0 16px' }}>عن عيادة الحركة</h1>
        <p style={{ fontSize: 16, color: '#94a3b8', maxWidth: 500, margin: '0 auto' }}>رسالتنا أن نعيدك إلى حياتك الكاملة بدون ألم</p>
      </div>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '64px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center', marginBottom: 80 }}>
          <div>
            <div style={{ fontSize: 13, color: '#22c55e', fontWeight: 700, letterSpacing: 2, marginBottom: 8 }}>قصتنا</div>
            <h2 style={{ fontSize: 30, fontWeight: 900, color: '#1a2332', marginBottom: 20 }}>عيادة وُلدت من شغف الحركة… وتفكير بمستقبل بلا قيود</h2>
            <p style={{ fontSize: 14, color: '#4b5563', lineHeight: 2, marginBottom: 16 }}>انطلقت Motion Clinic | عيادة الحركة من رؤية تتجاوز العلاج التقليدي، نحو مفهوم متكامل لإعادة بناء الحركة وتحسين جودة الحياة الصحية. نحن لا نعالج الألم فقط، بل نعيد تعريف العلاقة بين الجسم والأداء.</p>
            <p style={{ fontSize: 14, color: '#4b5563', lineHeight: 2 }}>يضم فريقنا نخبة من المعالجين الفيزيائيين المتخصصين الذين يجمعون بين الخبرة الأكاديمية والممارسة السريرية المتميزة.</p>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)', borderRadius: 20, padding: 40, textAlign: 'center' }}>
            <img src="uploads/شعار.jpeg" alt="Motion Clinic" style={{ width: 160, height: 160, objectFit: 'cover', borderRadius: '50%', border: '4px solid #22c55e', marginBottom: 20 }} />
            <div style={{ fontSize: 18, fontWeight: 900, color: '#1a2332' }}>عيادة الحركة</div>
            <div style={{ fontSize: 13, color: '#22c55e', fontWeight: 600 }}>Motion Clinic</div>
            <div style={{ fontSize: 12, color: '#64748b', marginTop: 8 }}>دمشق – تنظيم الاقزاز</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 64 }}>
          <div style={{ background: 'linear-gradient(135deg, #0f172a, #1a2e1a)', borderRadius: 20, padding: 36 }}>
            <div style={{ fontSize: 28, marginBottom: 12 }}>🎯</div>
            <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 12, color: '#22c55e' }}>رسالتنا</h3>
            <p style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.9, margin: 0 }}>تقديم رعاية علاجية متكاملة تستند إلى أحدث الأدلة العلمية، بهدف استعادة الحركة الكاملة وتحسين جودة حياة مراجعينا.</p>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)', borderRadius: 20, padding: 36 }}>
            <div style={{ fontSize: 28, marginBottom: 12 }}>🔭</div>
            <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 12, color: '#16a34a' }}>رؤيتنا</h3>
            <p style={{ fontSize: 14, color: '#374151', lineHeight: 1.9, margin: 0 }}>أن نصبح المرجع الأول والأكثر ثقة في سوريا في مجال العلاج الفيزيائي وإعادة التأهيل، وأن نكون مركزًا رياديًا يواكب التطور العالمي ويقود الابتكار في خدمات الحركة والأداء.</p>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <h2 style={{ fontSize: 30, fontWeight: 900, color: '#1a2332' }}>قيمنا الأساسية</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
          {values.map((v, i) => (
            <div key={i} style={{ background: '#fff', border: '1px solid #e8f5e9', borderRadius: 16, padding: '28px 20px', textAlign: 'center', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 28px rgba(34,197,94,0.15)'; e.currentTarget.style.borderColor = '#22c55e'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#e8f5e9'; }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{v.icon}</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#1a2332', marginBottom: 8 }}>{v.title}</div>
              <div style={{ fontSize: 13, color: '#64748b', lineHeight: 1.7 }}>{v.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────

const BookingPage = () => {
  const [step, setStep] = React.useState(1);
  const [form, setForm] = React.useState({ name: '', phone: '', service: '', date: '', time: '', notes: '' });
  const [submitted, setSubmitted] = React.useState(false);

  const services = ['العلاج الفيزيائي', 'التأهيل الرياضي', 'العلاج اليدوي', 'تحليل InBody', 'الحجامة', 'التغذية العلاجية', 'إعادة التأهيل بعد الجراحة', 'علاج الألم المزمن'];
  const times = ['9:00 ص', '10:00 ص', '11:00 ص', '12:00 م', '1:00 م', '2:00 م', '3:00 م', '4:00 م', '5:00 م', '6:00 م', '7:00 م'];

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const iStyle = { width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0', fontSize: 14, fontFamily: "'Cairo', sans-serif", direction: 'rtl', outline: 'none', boxSizing: 'border-box', color: '#1a2332', transition: 'border-color 0.2s' };
  const lStyle = { fontSize: 13, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 };

  if (submitted) return (
    <div style={{ fontFamily: "'Cairo', sans-serif", direction: 'rtl', paddingTop: 72, minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', maxWidth: 480, padding: 40 }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#f0fdf4', border: '3px solid #22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: 36 }}>✓</div>
        <h2 style={{ fontSize: 28, fontWeight: 900, color: '#1a2332', marginBottom: 12 }}>تم حجز موعدك!</h2>
        <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.8, marginBottom: 28 }}>شكراً <strong>{form.name}</strong>! سيتواصل معك فريقنا على <strong>{form.phone}</strong> لتأكيد الموعد.</p>
        <div style={{ background: '#f8fafb', borderRadius: 12, padding: '20px 24px', marginBottom: 24, textAlign: 'right' }}>
          {[['الخدمة', form.service], ['التاريخ', form.date], ['الوقت', form.time]].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #e2e8f0', fontSize: 14 }}>
              <span style={{ color: '#64748b' }}>{k}</span><span style={{ fontWeight: 700, color: '#1a2332' }}>{v}</span>
            </div>
          ))}
        </div>
        <a href="https://wa.me/963985088825?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%AD%D8%AC%D8%B2%20%D9%85%D9%88%D8%B9%D8%AF%20%D9%81%D9%8A%20%D8%B9%D9%8A%D8%A7%D8%AF%D8%A9%20%D8%A7%D9%84%D8%AD%D8%B1%D9%83%D8%A9%20%F0%9F%8C%BF" target="_blank" style={{ display: 'inline-block', background: '#25d366', color: '#fff', padding: '12px 28px', borderRadius: 10, textDecoration: 'none', fontSize: 14, fontWeight: 700 }}>تأكيد عبر واتساب</a>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "'Cairo', sans-serif", direction: 'rtl', paddingTop: 72 }}>
      <div style={{ background: 'linear-gradient(135deg, #0f172a, #1a2e1a)', padding: '64px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: 13, color: '#22c55e', fontWeight: 700, letterSpacing: 2, marginBottom: 8 }}>احجز موعدك</div>
        <h1 style={{ fontSize: 42, fontWeight: 900, color: '#fff', margin: '0 0 16px' }}>نموذج الحجز</h1>
        <p style={{ fontSize: 16, color: '#94a3b8', maxWidth: 500, margin: '0 auto' }}>احجز موعدك بسهولة وسنتواصل معك لتأكيد الحجز</p>
      </div>
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '48px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: 40 }}>
          {[1, 2, 3].map((s, i) => (
            <React.Fragment key={s}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: step >= s ? '#22c55e' : '#e2e8f0', color: step >= s ? '#fff' : '#94a3b8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800 }}>{step > s ? '✓' : s}</div>
                <div style={{ fontSize: 11, marginTop: 4, color: step >= s ? '#22c55e' : '#94a3b8', fontWeight: 600 }}>{['بياناتك', 'الخدمة', 'التأكيد'][i]}</div>
              </div>
              {i < 2 && <div style={{ height: 2, width: 60, margin: '0 4px', marginBottom: 16, background: step > s ? '#22c55e' : '#e2e8f0' }} />}
            </React.Fragment>
          ))}
        </div>
        <div style={{ background: '#fff', borderRadius: 20, padding: 36, boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0' }}>
          {step === 1 && (
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: '#1a2332', marginBottom: 24 }}>بياناتك الشخصية</h3>
              <div style={{ display: 'grid', gap: 18 }}>
                <div>
                  <label style={lStyle}>الاسم الكامل *</label>
                  <input style={iStyle} placeholder="أدخل اسمك الكامل" value={form.name} onChange={e => update('name', e.target.value)} onFocus={e => e.target.style.borderColor = '#22c55e'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
                </div>
                <div>
                  <label style={lStyle}>رقم الهاتف *</label>
                  <input style={iStyle} placeholder="09XXXXXXXX" value={form.phone} onChange={e => update('phone', e.target.value)} onFocus={e => e.target.style.borderColor = '#22c55e'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
                </div>
                <div>
                  <label style={lStyle}>ملاحظات (اختياري)</label>
                  <textarea style={{ ...iStyle, height: 80, resize: 'vertical' }} placeholder="معلومات إضافية عن حالتك..." value={form.notes} onChange={e => update('notes', e.target.value)} onFocus={e => e.target.style.borderColor = '#22c55e'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
                </div>
              </div>
              <button onClick={() => { if (form.name && form.phone) setStep(2); }} style={{ marginTop: 24, width: '100%', background: form.name && form.phone ? '#22c55e' : '#e2e8f0', color: form.name && form.phone ? '#fff' : '#94a3b8', border: 'none', padding: 14, borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: "'Cairo', sans-serif" }}>التالي ←</button>
            </div>
          )}
          {step === 2 && (
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: '#1a2332', marginBottom: 24 }}>اختر الخدمة والموعد</h3>
              <div style={{ display: 'grid', gap: 18 }}>
                <div>
                  <label style={lStyle}>الخدمة المطلوبة *</label>
                  <select style={iStyle} value={form.service} onChange={e => update('service', e.target.value)} onFocus={e => e.target.style.borderColor = '#22c55e'} onBlur={e => e.target.style.borderColor = '#e2e8f0'}>
                    <option value="">اختر الخدمة</option>
                    {services.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label style={lStyle}>تاريخ الموعد *</label>
                  <input type="date" style={iStyle} value={form.date} onChange={e => update('date', e.target.value)} min={new Date().toISOString().split('T')[0]} onFocus={e => e.target.style.borderColor = '#22c55e'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
                </div>
                <div>
                  <label style={lStyle}>وقت الموعد *</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                    {times.map(t => (
                      <button key={t} onClick={() => update('time', t)} style={{ padding: '10px 4px', borderRadius: 8, border: '1.5px solid ' + (form.time === t ? '#22c55e' : '#e2e8f0'), background: form.time === t ? '#f0fdf4' : '#fff', color: form.time === t ? '#22c55e' : '#374151', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: "'Cairo', sans-serif" }}>{t}</button>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                <button onClick={() => setStep(1)} style={{ flex: 1, background: '#f8fafb', color: '#374151', border: '1px solid #e2e8f0', padding: 14, borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: "'Cairo', sans-serif" }}>→ السابق</button>
                <button onClick={() => { if (form.service && form.date && form.time) setStep(3); }} style={{ flex: 2, background: form.service && form.date && form.time ? '#22c55e' : '#e2e8f0', color: form.service && form.date && form.time ? '#fff' : '#94a3b8', border: 'none', padding: 14, borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: "'Cairo', sans-serif" }}>التالي ←</button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: '#1a2332', marginBottom: 24 }}>تأكيد الحجز</h3>
              <div style={{ background: '#f8fafb', borderRadius: 12, padding: '20px 24px', marginBottom: 24 }}>
                {[['الاسم', form.name], ['الهاتف', form.phone], ['الخدمة', form.service], ['التاريخ', form.date], ['الوقت', form.time]].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #e2e8f0', fontSize: 14 }}>
                    <span style={{ color: '#64748b' }}>{k}</span><span style={{ fontWeight: 700, color: '#1a2332' }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button onClick={() => setStep(2)} style={{ flex: 1, background: '#f8fafb', color: '#374151', border: '1px solid #e2e8f0', padding: 14, borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: "'Cairo', sans-serif" }}>→ تعديل</button>
                <button onClick={async () => {
                  try {
                    await fetch('https://script.google.com/macros/s/AKfycbxVPxTDtYfRhbujyKD6hjctMYBomxkMX8qL6R5wMDzpmJSDjzHfsBcXm9508A0kX3ylTA/exec', {
                      method: 'POST', mode: 'no-cors',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ name: form.name, phone: form.phone, service: form.service, date: form.date, time: form.time, notes: form.notes }),
                    });
                  } catch(e) {}
                  setSubmitted(true);
                }} style={{ flex: 2, background: '#22c55e', color: '#fff', border: 'none', padding: 14, borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: "'Cairo', sans-serif" }}>✓ تأكيد الحجز</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────

const ContactPage = () => {
  const [sent, setSent] = React.useState(false);
  const [msg, setMsg] = React.useState({ name: '', phone: '', message: '' });
  const iStyle = { width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0', fontSize: 14, fontFamily: "'Cairo', sans-serif", direction: 'rtl', outline: 'none', boxSizing: 'border-box', color: '#1a2332', transition: 'border-color 0.2s' };

  return (
    <div style={{ fontFamily: "'Cairo', sans-serif", direction: 'rtl', paddingTop: 72 }}>
      <div style={{ background: 'linear-gradient(135deg, #0f172a, #1a2e1a)', padding: '64px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: 13, color: '#22c55e', fontWeight: 700, letterSpacing: 2, marginBottom: 8 }}>نحن هنا</div>
        <h1 style={{ fontSize: 42, fontWeight: 900, color: '#fff', margin: '0 0 16px' }}>تواصل معنا</h1>
        <p style={{ fontSize: 16, color: '#94a3b8', maxWidth: 500, margin: '0 auto' }}>فريقنا جاهز للإجابة على كل استفساراتك</p>
      </div>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '64px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
        <div>
          <h2 style={{ fontSize: 26, fontWeight: 900, color: '#1a2332', marginBottom: 28 }}>معلومات التواصل</h2>
          {[
            { icon: '📍', title: 'العنوان', lines: ['دمشق – تنظيم الاقزاز', 'سوريا'] },
            { icon: '📞', title: 'الهاتف', lines: ['0985088825'] },
            { icon: '🕐', title: 'ساعات العمل', lines: ['السبت – الخميس: 9ص – 10م', 'الجمعة: مغلق'] },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 16, marginBottom: 20, padding: 16, background: '#f8fafb', borderRadius: 12, border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: 24, flexShrink: 0 }}>{item.icon}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#1a2332', marginBottom: 4 }}>{item.title}</div>
                {item.lines.map((l, j) => <div key={j} style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6 }}>{l}</div>)}
              </div>
            </div>
          ))}
          <a href="https://wa.me/963985088825?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%AD%D8%AC%D8%B2%20%D9%85%D9%88%D8%B9%D8%AF%20%D9%81%D9%8A%20%D8%B9%D9%8A%D8%A7%D8%AF%D8%A9%20%D8%A7%D9%84%D8%AD%D8%B1%D9%83%D8%A9%20%F0%9F%8C%BF" target="_blank" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, background: '#25d366', color: '#fff', padding: 14, borderRadius: 12, textDecoration: 'none', fontSize: 15, fontWeight: 700, boxShadow: '0 8px 20px rgba(37,211,102,0.3)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
            تواصل عبر واتساب
          </a>
        </div>
        <div>
          <h2 style={{ fontSize: 26, fontWeight: 900, color: '#1a2332', marginBottom: 28 }}>أرسل رسالة</h2>
          {sent ? (
            <div style={{ background: '#f0fdf4', border: '1px solid #22c55e', borderRadius: 16, padding: 32, textAlign: 'center' }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>✅</div>
              <div style={{ fontSize: 17, fontWeight: 700, color: '#16a34a', marginBottom: 8 }}>تم إرسال رسالتك!</div>
              <div style={{ fontSize: 13, color: '#64748b' }}>سنتواصل معك في أقرب وقت ممكن.</div>
            </div>
          ) : (
            <div style={{ background: '#fff', borderRadius: 20, padding: 32, boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0' }}>
              <div style={{ display: 'grid', gap: 16 }}>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>الاسم</label>
                  <input style={iStyle} placeholder="اسمك" value={msg.name} onChange={e => setMsg(m => ({ ...m, name: e.target.value }))} onFocus={e => e.target.style.borderColor = '#22c55e'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
                </div>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>رقم الهاتف</label>
                  <input style={iStyle} placeholder="09XXXXXXXX" value={msg.phone} onChange={e => setMsg(m => ({ ...m, phone: e.target.value }))} onFocus={e => e.target.style.borderColor = '#22c55e'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
                </div>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>رسالتك</label>
                  <textarea style={{ ...iStyle, height: 120, resize: 'vertical' }} placeholder="اكتب رسالتك هنا..." value={msg.message} onChange={e => setMsg(m => ({ ...m, message: e.target.value }))} onFocus={e => e.target.style.borderColor = '#22c55e'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
                </div>
                <button onClick={() => { if (msg.name && msg.phone && msg.message) setSent(true); }} style={{ background: '#22c55e', color: '#fff', border: 'none', padding: 14, borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: "'Cairo', sans-serif", boxShadow: '0 8px 20px rgba(34,197,94,0.3)' }}>إرسال الرسالة</button>
              </div>
            </div>
          )}
          <div style={{ marginTop: 24, borderRadius: 16, overflow: 'hidden', border: '1px solid #e2e8f0', height: 160, background: 'linear-gradient(135deg, #e8f5e9, #f0fdf4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontSize: 32 }}>📍</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#1a2332' }}>دمشق – تنظيم الاقزاز</div>
            <a href="https://maps.google.com" target="_blank" style={{ fontSize: 12, color: '#22c55e', fontWeight: 600 }}>فتح في خرائط جوجل ↗</a>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { ServicesPage, AboutPage, BookingPage, ContactPage });
