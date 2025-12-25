
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Info, FileCheck } from 'lucide-react';

const ApplicationForm: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigate('/thank-you');
    }, 1500);
  };

  return (
    <div className="py-20 bg-brand-vanilla/10 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-brand-navy/5">
          {/* Header */}
          <div className="bg-brand-navy text-white p-10 text-center">
            <h1 className="text-3xl font-bold mb-4 font-cinzel tracking-wider">طلب الحصول على حق الامتياز (Franchise Application)</h1>
            <p className="text-brand-gold opacity-90 text-lg">
              نقدر اهتمامك بـ VRESIANA. يرجى تعبئة البيانات بدقة ليتمكن فريقنا من دراسة إمكانية الشراكة.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-10 space-y-12">
            
            {/* Section 1: Personal Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-brand-navy border-r-4 border-brand-gold pr-4">1. المعلومات الشخصية</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 block">الاسم الكامل [Required]</label>
                  <input required type="text" className="w-full p-3 border-2 border-gray-100 rounded-lg focus:border-brand-gold focus:outline-none transition-colors" placeholder="مثال: أحمد محمد" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 block">اسم الشركة (إن وجد)</label>
                  <input type="text" className="w-full p-3 border-2 border-gray-100 rounded-lg focus:border-brand-gold focus:outline-none transition-colors" placeholder="اسم كيانكم التجاري" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 block">رقم الهاتف (واتساب) مع المفتاح الدولي [Required]</label>
                  <input required type="tel" className="w-full p-3 border-2 border-gray-100 rounded-lg focus:border-brand-gold focus:outline-none transition-colors text-left" placeholder="+966 50..." />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 block">البريد الإلكتروني (سيصلك الملف عليه) [Required]</label>
                  <input required type="email" className="w-full p-3 border-2 border-gray-100 rounded-lg focus:border-brand-gold focus:outline-none transition-colors text-left" placeholder="example@domain.com" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-gray-700 block">العنوان (الدولة / المدينة) [Required]</label>
                  <input required type="text" className="w-full p-3 border-2 border-gray-100 rounded-lg focus:border-brand-gold focus:outline-none transition-colors" placeholder="مثال: السعودية / الرياض" />
                </div>
              </div>
            </div>

            {/* Section 2: Prof Experience */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-brand-navy border-r-4 border-brand-gold pr-4">2. الخبرة المهنية</h2>
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-bold text-gray-700 mb-3 block">هل سبق لك العمل في مجال العطور/التجزئة؟</label>
                  <div className="flex gap-8">
                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="perfume_exp" className="w-5 h-5 accent-brand-gold" /> نعم</label>
                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="perfume_exp" className="w-5 h-5 accent-brand-gold" /> لا</label>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700 mb-3 block">هل عملت كوكيل أو موزّع لعلامات تجارية سابقاً؟</label>
                  <div className="flex gap-8">
                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="agent_exp" className="w-5 h-5 accent-brand-gold" /> نعم</label>
                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="agent_exp" className="w-5 h-5 accent-brand-gold" /> لا</label>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 block">إذا كانت الإجابة نعم، يرجى ذكر الأسماء ومدة العمل:</label>
                  <textarea rows={3} className="w-full p-3 border-2 border-gray-100 rounded-lg focus:border-brand-gold focus:outline-none transition-colors" placeholder="اذكر تجاربك السابقة هنا..."></textarea>
                </div>
              </div>
            </div>

            {/* Section 3: Financials */}
            <div className="space-y-6 bg-brand-navy/5 p-6 rounded-xl border border-brand-navy/10">
              <div className="flex items-center gap-2 text-brand-navy mb-2">
                <Info size={20} className="text-brand-gold" />
                <h2 className="text-2xl font-bold">3. الجاهزية الاستثمارية</h2>
              </div>
              <div className="space-y-4">
                <label className="text-sm font-bold text-gray-700 block">ما هو حجم رأس المال المرصود للاستثمار المبدئي؟</label>
                <select required className="w-full p-4 bg-white border-2 border-brand-navy/10 rounded-lg focus:border-brand-gold focus:outline-none font-bold text-brand-navy">
                  <option value="">اختر قيمة الاستثمار المخطط له</option>
                  <option value="50-75">$50,000 - $75,000</option>
                  <option value="75-100">$75,000 - $100,000</option>
                  <option value="100+">أكثر من $100,000</option>
                </select>
                <p className="text-xs text-gray-500 italic">* الحد الأدنى للاستثمار في VRESIANA يبدأ من 50 ألف دولار أمريكي لضمان معايير الجودة.</p>
              </div>
            </div>

            {/* Section 4: Market */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-brand-navy border-r-4 border-brand-gold pr-4">4. السوق والموقع المقترح</h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 block">من هم المنافسون الرئيسيون في منطقتك؟</label>
                  <textarea rows={2} className="w-full p-3 border-2 border-gray-100 rounded-lg focus:border-brand-gold focus:outline-none transition-colors" placeholder="اذكر المنافسين في مدينتك..."></textarea>
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700 mb-3 block">ما هو نوع الموقع المقترح لافتتاح الفرع؟</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="p-4 border-2 border-gray-100 rounded-lg flex items-center gap-3 cursor-pointer hover:border-brand-gold transition-all">
                      <input type="radio" name="location_type" className="accent-brand-gold w-5 h-5" />
                      <span>داخل مول تجاري (Mall)</span>
                    </label>
                    <label className="p-4 border-2 border-gray-100 rounded-lg flex items-center gap-3 cursor-pointer hover:border-brand-gold transition-all">
                      <input type="radio" name="location_type" className="accent-brand-gold w-5 h-5" />
                      <span>شارع حيوي / سوق مفتوح</span>
                    </label>
                    <label className="p-4 border-2 border-gray-100 rounded-lg flex items-center gap-3 cursor-pointer hover:border-brand-gold transition-all">
                      <input type="radio" name="location_type" className="accent-brand-gold w-5 h-5" />
                      <span>غير محدد بعد</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 5: Management */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-brand-navy border-r-4 border-brand-gold pr-4">5. الإدارة والتفرغ</h2>
              <div>
                <label className="text-sm font-bold text-gray-700 mb-3 block">ما هي خطتك لإدارة المشروع؟</label>
                <div className="space-y-3">
                  <label className="p-4 bg-gray-50 rounded-lg flex items-center gap-3 cursor-pointer border border-transparent hover:border-brand-gold transition-all">
                    <input type="radio" name="management" className="accent-brand-gold w-5 h-5" />
                    <span>تفرغ وإدارة شخصية كاملة.</span>
                  </label>
                  <label className="p-4 bg-gray-50 rounded-lg flex items-center gap-3 cursor-pointer border border-transparent hover:border-brand-gold transition-all">
                    <input type="radio" name="management" className="accent-brand-gold w-5 h-5" />
                    <span>توظيف مدير تشغيل مع إشراف عام.</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Section 6: Marketing */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-brand-navy border-r-4 border-brand-gold pr-4">6. التسويق والعلاقات</h2>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 block">تحدث باختصار عن شبكة علاقاتك أو قدرتك التسويقية في المنطقة:</label>
                <textarea rows={4} className="w-full p-3 border-2 border-gray-100 rounded-lg focus:border-brand-gold focus:outline-none transition-colors" placeholder="كيف ستساهم في إنجاح الفرع تسويقياً؟"></textarea>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-8 text-center border-t border-gray-100">
              <button 
                type="submit" 
                disabled={loading}
                className="inline-flex items-center gap-4 bg-brand-navy text-white px-16 py-6 rounded-sm font-bold text-xl hover:bg-brand-gold hover:text-brand-navy transition-all shadow-2xl disabled:opacity-70"
              >
                {loading ? 'جاري الإرسال...' : 'إرسال الطلب واستلام ملف الشركة'}
                {!loading && <FileCheck size={24} />}
              </button>
              <p className="mt-4 text-sm text-gray-400">سيتم إرسال الملف التعريفي والكتالوج فور إرسال الطلب.</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApplicationForm;
