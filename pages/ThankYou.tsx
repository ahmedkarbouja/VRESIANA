
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

const ThankYou: React.FC = () => {
  return (
    <div className="py-32 flex items-center justify-center bg-brand-navy min-h-[80vh] text-white">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <div className="w-24 h-24 bg-brand-gold rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl animate-bounce">
          <CheckCircle2 size={48} className="text-brand-navy" />
        </div>
        
        <h1 className="text-4xl font-bold mb-6">شكراً لك، تم استلام طلب الانضمام بنجاح!</h1>
        
        <div className="space-y-8 text-right bg-white/5 p-10 rounded-2xl border border-white/10 mb-12">
          <div className="flex gap-4">
            <Mail className="text-brand-gold flex-shrink-0" />
            <div>
              <h4 className="font-bold text-xl mb-2 gold-text">الملف التعريفي</h4>
              <p className="opacity-80 leading-relaxed">
                تم إرسال نسخة من ملف VRESIANA Profile وكتالوج المنتجات إلى بريدك الإلكتروني (يرجى تفقد صندوق الوارد أو الـ Spam). ستجد فيه تفاصيل نماذج الفروع.
              </p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <Clock className="text-brand-gold flex-shrink-0" />
            <div>
              <h4 className="font-bold text-xl mb-2 gold-text">مراجعة الطلب</h4>
              <p className="opacity-80 leading-relaxed">
                سيقوم فريق التوسع بمراجعة بياناتك وإجاباتك بدقة.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-6 h-6 rounded-full bg-brand-gold text-brand-navy flex items-center justify-center font-bold text-xs flex-shrink-0 mt-1">3</div>
            <div>
              <h4 className="font-bold text-xl mb-2 gold-text">الخطوة التالية</h4>
              <p className="opacity-80 leading-relaxed">
                في حال تطابق الشروط المبدئية، سيتواصل معك أحد مستشارينا خلال 48 ساعة عمل لتحديد موعد مقابلة (عن بعد) ومناقشة التفاصيل المالية.
              </p>
            </div>
          </div>
        </div>

        <Link 
          to="/" 
          className="inline-flex items-center gap-4 bg-brand-gold text-brand-navy px-12 py-5 rounded-sm font-bold text-lg hover:bg-white transition-all shadow-2xl"
        >
          <ArrowRight className="rotate-180" size={20} />
          عودة للصفحة الرئيسية
        </Link>
      </div>
    </div>
  );
};

export default ThankYou;
