
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8 border-t border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="mb-6">
              <span className="font-cinzel text-3xl gold-text block">VRESIANA</span>
              <span className="text-xs tracking-widest uppercase opacity-60">Global Luxury Perfumes</span>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              علامة تجارية رائدة في عالم العطور الفاخرة، تدمج أصالة الشرق بحداثة الغرب لتقديم تجربة عطرية لا تُنسى في أكثر من 15 دولة.
            </p>
          </div>
          <div>
            <h4 className="gold-text font-bold mb-6">روابط سريعة</h4>
            <ul className="space-y-3 text-sm opacity-80">
              <li><a href="#" className="hover:gold-text transition-colors">قصة النجاح</a></li>
              <li><a href="#" className="hover:gold-text transition-colors">كتالوج المنتجات</a></li>
              <li><a href="#" className="hover:gold-text transition-colors">شروط الامتياز</a></li>
              <li><a href="#" className="hover:gold-text transition-colors">سياسة الخصوصية</a></li>
            </ul>
          </div>
          <div>
            <h4 className="gold-text font-bold mb-6">تواصل معنا</h4>
            <ul className="space-y-3 text-sm opacity-80">
              <li>المقر الرئيسي: الولايات المتحدة الأمريكية</li>
              <li>البريد: expansion@vresiana.com</li>
              <li>دعم الوكلاء: +1 (234) 567-8900</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-xs opacity-40">
          <p>© {new Date().getFullYear()} VRESIANA PERFUME. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
