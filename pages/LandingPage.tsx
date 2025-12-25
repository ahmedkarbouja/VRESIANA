
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Star, 
  CheckCircle, 
  Play, 
  ShieldCheck, 
  TrendingUp, 
  Package, 
  Layout, 
  Users, 
  Megaphone, 
  MapPin, 
  ArrowRight,
  HelpCircle,
  FileText
} from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="overflow-x-hidden">
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center luxury-gradient text-white pt-20 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] border-[50px] border-brand-gold rounded-full -mr-64 -mt-64 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] border-[50px] border-brand-gold rounded-full -ml-64 -mb-64 blur-3xl opacity-30"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-right">
            <span className="inline-block bg-brand-gold/20 text-brand-gold px-4 py-1 rounded-full text-sm mb-6 border border-brand-gold/30">
              فرصة حصرية لروّاد الأعمال الطموحين لامتلاك مشروع تحت اسم عالمي
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              امتلك وكالة <span className="gold-text font-cinzel">VRESIANA Perfume</span> الفاخرة في مدينتك
            </h1>
            <p className="text-xl md:text-2xl mb-10 opacity-90 leading-relaxed font-light">
              انضم لعلامة تجارية رائدة حققت نمواً عالمياً بأكثر من 104 فرع ناجح في 15 دولة.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { label: 'هامش ربح يصل إلى 35%', icon: <Star className="text-brand-gold" /> },
                { label: 'استرداد رأس المال من 6 - 12 شهراً', icon: <Star className="text-brand-gold" /> },
                { label: 'أكثر من 170 منتج مرخص وجاهز للبيع', icon: <Star className="text-brand-gold" /> },
              ].map((feature, idx) => (
                <div key={idx} className="bg-white/5 p-4 rounded-lg border border-white/10 flex flex-col items-center text-center">
                  <span className="mb-2">{feature.icon}</span>
                  <span className="text-sm font-medium">{feature.label}</span>
                </div>
              ))}
            </div>
            
            <Link 
              to="/apply" 
              className="inline-flex items-center gap-4 bg-brand-gold text-brand-navy px-10 py-5 rounded-sm font-bold text-lg hover:scale-105 transition-all shadow-2xl"
            >
              ابدأ رحلة النجاح الآن
              <ArrowRight size={20} />
            </Link>
          </div>
          
          <div className="relative hidden lg:block">
            <img 
              src="https://picsum.photos/seed/perfume/800/1000" 
              alt="Vresiana Perfume Luxury" 
              className="rounded-lg shadow-2xl border-4 border-brand-gold/20"
            />
            <div className="absolute -bottom-10 -left-10 bg-brand-navy p-8 border border-brand-gold rounded-lg shadow-2xl">
              <p className="text-5xl font-cinzel gold-text font-bold mb-1">104+</p>
              <p className="text-sm uppercase tracking-widest opacity-70">فرع حول العالم</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Value Proposition */}
      <section className="py-24 bg-white" id="about">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-6">
              الاستثمار بنظام Franchise مع VRESIANA: هو خيارك الآمن، وطريقك المختصر للقمة.
            </h2>
            <p className="text-lg text-gray-600">
              ماذا يعني أن تمتلك Franchise؟ ببساطة، هو أن تبدأ مشروعك من حيث انتهى الآخرون بالنجاح، بدلاً من أن تضيع سنواتك في البداية من الصفر.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Win Case */}
            <div className="bg-brand-navy/5 p-10 rounded-2xl border-r-4 border-brand-gold">
              <h3 className="text-2xl font-bold text-brand-navy mb-8">ماذا تمنحك VRESIANA؟ (المكاسب)</h3>
              <div className="space-y-8">
                {[
                  { title: "اسم عالمي يسبقك", text: "تحصل فوراً على علامة تجارية مرموقة تمنحك ثقة العملاء ومصداقية عالية في السوق من اليوم الأول، دون الحاجة لبناء اسمك من العدم." },
                  { title: "منتجات جاهزة للربح", text: "لا حاجة للتصنيع أو التجارب؛ لديك فوراً 170 منتج نيش مرخص وجاهز للبيع، أثبتت نجاحها وطلبها العالي في 15 دولة." },
                  { title: "شراكة تضمن الاستدامة", text: "لن تواجه تحديات السوق منفرداً؛ نحن نوفر لك البنية التحتية، الخبرة اللوجستية، والدعم الفني المستمر لتتفرغ أنت للإدارة وتحقيق الأهداف البيعية." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 mt-1"><CheckCircle className="text-green-600" /></div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Risk Case */}
            <div className="bg-red-50 p-10 rounded-2xl border-r-4 border-red-500">
              <h3 className="text-2xl font-bold text-red-900 mb-8">لماذا تتحمل أعباء التأسيس والمخاطرة منفرداً؟</h3>
              <div className="space-y-8">
                {[
                  { title: "احتمالية الخسارة المالية", text: "البدء بمفردك يعني مواجهة المجهول. الإحصائيات تؤكد فشل 80% من المشاريع الناشئة في عامها الأول لعدم وجود نظام عمل يحمي رأس المال." },
                  { title: "سنوات من التطوير الشاق", text: "ستحتاج لسنوات طويلة وميزانيات ضخمة لتطوير عطور خاصة واختبار جودتها، مع احتمالية كبيرة لرفض السوق لها." },
                  { title: "تحدي بناء السمعة", text: "ستدخل السوق كاسم مجهول، وستضطر لاستنزاف ميزانيتك على التسويق فقط لتعريف الناس بوجودك." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 mt-1"><div className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center text-xs font-bold">!</div></div>
                    <div>
                      <h4 className="font-bold text-lg text-red-900 mb-1">{item.title}</h4>
                      <p className="text-red-700 leading-relaxed opacity-80">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Founder Video Section */}
      <section className="py-24 luxury-gradient text-white relative">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">من قلب فرعنا في أمريكا: الرئيس التنفيذي يوجه لك رسالة خاصة.</h2>
          <p className="text-xl opacity-80 mb-12 max-w-3xl mx-auto font-light">
            قبل أن نتحدث في التفاصيل، استمع إلى كلمة المؤسس حول "معادلة النجاح" التي نطبقها عالمياً، ولماذا اخترنا مدينتك تحديداً للبحث عن شريك استراتيجي يمثل VRESIANA.
          </p>
          
          <div className="relative max-w-4xl mx-auto group">
            <div className="aspect-video bg-black/40 rounded-2xl overflow-hidden border-2 border-brand-gold/30 relative flex items-center justify-center cursor-pointer">
              <img src="https://picsum.photos/seed/office/1200/675" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" alt="Video Placeholder" />
              <div className="relative z-10 bg-brand-gold text-brand-navy p-6 rounded-full shadow-2xl hover:scale-110 transition-all">
                <Play fill="currentColor" size={48} />
              </div>
              <div className="absolute bottom-6 left-6 text-left">
                <p className="text-brand-gold font-bold">اضغط للاستماع للرسالة الكاملة ▶</p>
              </div>
            </div>
          </div>
          
          <p className="mt-8 italic text-brand-gold text-lg">"نحن لا نبحث عن مجرد مستثمر، بل نبحث عن شريك نجاح.. هل أنت هو؟"</p>
        </div>
      </section>

      {/* 4. The Package */}
      <section className="py-24 bg-brand-vanilla/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-navy mb-6 font-cinzel">VRESIANA: نعيد تعريف الفخامة في عالم Niche Perfume.</h2>
            <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
              انطلقنا برؤية تدمج أصالة الشرق بحداثة الغرب، لنقدم تجربة عطرية استثنائية. اليوم، بفضل نموذج عملنا القوي، توسعنا في 15 دولة وأصبحنا الخيار الأول للمستثمر الباحث عن الجودة والربحية، بعيداً عن تعقيدات التصنيع.
            </p>
            <h3 className="text-2xl font-bold text-brand-gold mt-12 mb-4 underline decoration-brand-gold underline-offset-8">شراكتك معنا تمنحك "مفتاح التشغيل" فوراً.. إليك ما ستحصل عليه:</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "اسم عالمي يسبقك", text: "ستُمثل علامة VRESIANA في مدينتك، مستفيداً من سمعتنا العالمية وقاعدة عملائنا، مما يمنحك مصداقية فورية.", icon: <ShieldCheck size={40} className="text-brand-gold" /> },
              { title: "170+ منتج Niche جاهز", text: "تجاوز عناء التصنيع. امتلك فوراً تشكيلة فاخرة ومرخصة من عطور الـ Niche، أثبتت نجاحها وطلبها العالي عالمياً.", icon: <Package size={40} className="text-brand-gold" /> },
              { title: "هندسة وتصميم الفرع", text: "نحن نصمم نجاحك. ستحصل على مخططات هندسية جاهزة للتنفيذ، تعكس هوية الفخامة وتضمن تجربة عميل لا تُنسى.", icon: <Layout size={40} className="text-brand-gold" /> },
              { title: "دليل التشغيل الشامل", text: "لن تكون في حيرة. سنسلمك دليلاً يغطي أدق تفاصيل إدارة الفرع، من سلاسل التوريد والمخزون وحتى خدمة العملاء.", icon: <TrendingUp size={40} className="text-brand-gold" /> },
              { title: "تدريب احترافي للكادر", text: "نحول موظفيك إلى خبراء. نقدم برامج تدريب لفريق مبيعاتك لتمكينهم من \"لغة العطور\" وفنون الإقناع، لضمان أعلى مبيعات.", icon: <Users size={40} className="text-brand-gold" /> },
              { title: "دعم تسويقي مركزي", text: "نجاحك هو نجاحنا. ستستفيد من حملاتنا الإعلانية العالمية، وسنزودك بمحتوى بصري وتسويقي احترافي لدعم فرعك.", icon: <Megaphone size={40} className="text-brand-gold" /> },
            ].map((pkg, idx) => (
              <div key={idx} className="bg-white p-8 border border-brand-navy/10 rounded-lg hover:shadow-2xl hover:border-brand-gold transition-all group">
                <div className="mb-6 group-hover:scale-110 transition-transform">{pkg.icon}</div>
                <h4 className="text-xl font-bold text-brand-navy mb-3">{pkg.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{pkg.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Expansion & Testimonials */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-center mb-24">
            <div className="lg:w-1/2">
              <h3 className="text-4xl font-bold text-brand-navy mb-6">وجهتنا القادمة: المملكة العربية السعودية 🇸🇦</h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                ضمن خطتنا للتوسع الإقليمي، يجري العمل حالياً على تجهيز فرع VRESIANA الجديد في السعودية. خطوة استراتيجية نهدف من خلالها لتعزيز تواجدنا في السوق الخليجي والوصول لعملائنا في المملكة بشكل مباشر.
              </p>
              <div className="bg-brand-navy text-white p-6 rounded-lg inline-block shadow-xl">
                <p className="text-sm opacity-60 uppercase tracking-widest mb-1">Status</p>
                <p className="text-xl font-bold">Under Implementation - قيد التنفيذ</p>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <img src="https://picsum.photos/seed/riyadh/600/400" className="rounded-2xl shadow-2xl" alt="Saudi Expansion" />
              <div className="absolute top-4 right-4 bg-brand-gold text-brand-navy px-4 py-1 rounded font-bold shadow-lg">New Location</div>
            </div>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-navy">ماذا يقول شركاؤنا الحاليون؟</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-brand-navy/5 p-8 rounded-xl italic text-gray-700 border border-brand-navy/5">
                <div className="flex text-brand-gold mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                "بدأت العمل مع فيرسيانا منذ عامين، وكان القرار الأفضل في مسيرتي التجارية. الدعم الفني وتنوع المنتجات جعل المبيعات تتجاوز توقعاتي في الربع الأول."
                <div className="mt-6 not-italic font-bold text-brand-navy">— مستثمر فرع تركيا</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Ideal Partner Profile */}
      <section className="py-24 luxury-gradient text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/3">
              <h2 className="text-4xl font-bold mb-6">هل أنت الشريك الاستراتيجي الذي نبحث عنه؟</h2>
              <p className="text-xl opacity-80 leading-relaxed">
                شراكتنا مبنية على التميز، لذا نبحث عن صفات محددة في وكلائنا:
              </p>
            </div>
            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "القدرة المالية", desc: "القدرة على استثمار رأس مال يبدأ من $50,000 لتغطية رسوم الـ Franchise وتكاليف التجهيز." },
                { title: "العقلية الريادية", desc: "الجدية التامة في العمل والرغبة في الالتزام بمعايير الجودة العالمية لتمثيل العلامة." },
                { title: "الشغف بالتميز", desc: "الإيمان بأن تقديم تجربة عميل فاخرة هو السر الحقيقي للنجاح المستدام." }
              ].map((c, i) => (
                <div key={i} className="bg-white/10 p-8 rounded-lg border border-white/20 hover:bg-white/20 transition-all">
                  <h4 className="text-xl font-bold gold-text mb-4">{c.title}</h4>
                  <p className="text-sm opacity-80 leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Roadmap */}
      <section className="py-24 bg-white" id="roadmap">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-brand-navy mb-16">3 خطوات تفصلك عن امتلاك فرعك الخاص.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-brand-gold/20 -z-10"></div>
            {[
              { step: "1", title: "تقديم الطلب", text: "املأ النموذج في الأسفل لتنضم لقائمة المرشحين الأولية." },
              { step: "2", title: "المقابلة والتقييم", text: "اجتماع مع فريق التوسع لمناقشة التفاصيل وتوقيع العقود." },
              { step: "3", title: "التجهيز والافتتاح", text: "استلم المخططات، ابدأ التدريب، واستعد لقص شريط الافتتاح." }
            ].map((step, i) => (
              <div key={i} className="text-center group">
                <div className="w-24 h-24 bg-brand-navy text-brand-gold rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 border-4 border-white shadow-xl group-hover:scale-110 transition-transform">
                  {step.step}
                </div>
                <h4 className="text-2xl font-bold text-brand-navy mb-3">{step.title}</h4>
                <p className="text-gray-600">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="py-24 bg-brand-navy/5">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-brand-navy text-center mb-12 flex items-center justify-center gap-4">
            <HelpCircle className="text-brand-gold" />
            إجابات لأهم استفساراتك
          </h2>
          <div className="space-y-4">
            {[
              { q: "هل أحتاج لخبرة سابقة في مجال العطور؟", a: "لا. نظام الـ Franchise لدينا مصمم ليعمل بنجاح بغض النظر عن خلفيتك. نوفر لك تدريباً شاملاً وأدلة تشغيل تغطي كل جانب، مما يجعلك خبيراً من اليوم الأول." },
              { q: "كم فترة استرداد رأس المال (ROI) المتوقعة؟", a: "بناءً على أداء فروعنا الحالية، يتراوح المتوسط بين 6 إلى 12 شهراً، وهو معدل قياسي وسريع مقارنة بقطاع التجزئة التقليدي." },
              { q: "هل تساعدونني في اختيار موقع الفرع؟", a: "بالتأكيد. فريقنا الهندسي والتجاري سيقوم بتحليل المواقع المقترحة في مدينتك لضمان اختيار المكان الأنسب (High Traffic) الذي يضمن لك أعلى مبيعات." },
              { q: "ماذا يشمل مبلغ الاستثمار؟", a: "الاستثمار يغطي رسوم الامتياز، حزمة المنتجات الأولية الجاهزة للبيع (Stock)، المخططات الهندسية وتصاميم الديكور، بالإضافة إلى التدريب والدعم التسويقي." },
              { q: "كم يستغرق تجهيز وافتتاح الفرع؟", a: "من لحظة توقيع العقد، تستغرق العملية عادةً بين 45 إلى 60 يوماً فقط. تشمل هذه الفترة تصميم وتنفيذ الديكور، شحن المنتجات، وتدريب طاقم العمل." }
            ].map((faq, i) => (
              <details key={i} className="bg-white p-6 rounded-lg border border-brand-navy/10 group">
                <summary className="text-lg font-bold text-brand-navy cursor-pointer list-none flex justify-between items-center">
                  {faq.q}
                  <span className="text-brand-gold text-2xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-4 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-6">الفرص العظيمة لا تنتظر طويلاً.</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            الفرص محدودة لكل مدينة. لا تدع شخصاً آخر يسبقك لتمثيل VRESIANA في منطقتك. ابدأ الخطوة الأولى: املأ طلب الوكالة لتحصل فوراً على الملف التعريفي الشامل (PDF) الذي يستعرض:
          </p>
          
          <ul className="text-right max-w-sm mx-auto space-y-3 mb-12 text-gray-700 font-medium">
            <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full gold-bg"></div> قصة VRESIANA وانتشارها العالمي.</li>
            <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full gold-bg"></div> نماذج الفروع وتصاميمها.</li>
            <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full gold-bg"></div> كتالوج المنتجات الكامل.</li>
          </ul>

          <Link 
            to="/apply" 
            className="inline-flex items-center gap-4 bg-brand-navy text-white px-12 py-6 rounded-sm font-bold text-xl hover:bg-brand-gold hover:text-brand-navy transition-all shadow-2xl"
          >
            <FileText size={24} />
            تعبئة طلب الوكالة وتحميل الملف الآن
          </Link>
        </div>
        <div className="absolute top-1/2 left-0 w-full h-1 bg-brand-gold/10 -translate-y-1/2 -z-0"></div>
      </section>
    </div>
  );
};

export default LandingPage;
