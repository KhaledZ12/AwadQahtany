import React, { useEffect } from 'react';
import { LegalDocType } from '../types';
import { FIRM_INFO } from '../data/lawFirmData';

interface LegalModalProps {
  legalDoc: LegalDocType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  legalDoc,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (legalDoc) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [legalDoc, onClose]);

  if (!legalDoc) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-dark-navy/75"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-pure-white border border-outline-subtle rounded-md max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-8 flex flex-col gap-5">
          <div className="flex items-center justify-between border-b border-outline-subtle pb-4">
            <h2 className="font-headline text-headline-sm text-deep-navy">
              {legalDoc === 'privacy'
                ? 'سياسة الخصوصية وحماية البيانات'
                : 'الشروط والأحكام وإخلاء المسؤولية'}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق"
              className="w-9 h-9 rounded border border-outline-subtle text-deep-navy flex items-center justify-center hover:bg-surface cursor-pointer"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {legalDoc === 'privacy' ? (
            <div className="flex flex-col gap-4 font-body text-body-md text-dark-text">
              <p>
                يلتزم {FIRM_INFO.fullName} (ترخيص رقم {FIRM_INFO.licenseNumber}) بالحفاظ على سرية وخصوصية كافة البيانات التي يزودنا بها المراجعون عبر الموقع الإلكتروني أو قنوات التواصل المعتمدة.
              </p>
              <p>
                تُستخدم البيانات التي يزودنا بها العميل عبر قنوات التواصل المباشرة حصراً لغرض التواصل وتنسيق موعد الاستشارة أو تقديم الرأي المبدئي حول نوع الخدمة المطلوبة، ولا يتم مشاركتها مع أي طرف ثالث إلا بما تقتضيه الأنظمة المرعية في المملكة العربية السعودية.
              </p>
              <p>
                نوصي بعدم إرسال المستندات السرية أو الحساسة عبر الرسائل الأولية قبل التنسيق المباشر مع المكتب وتحديد نطاق الخدمة رسمياً.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4 font-body text-body-md text-dark-text">
              <p>
                المحتوى المنشور في هذا الموقع الإلكتروني من مقالات وتوصيفات عامة للخدمات يُقصد به التوعية المعرفية العامة بالأنظمة السعودية، ولا يمثل استشارة قانونية ملزمة أو رأياً مهنياً خاصاً بحالة بعينها.
              </p>
              <p>
                لا ينشأ عن مجرد تصفح الموقع أو إرسال رسائل التواصل الأولية علاقة محامٍ بموكل، إذ تقتضي العلاقة المهنية دراسة المستندات وتوقيع اتفاقية أو وكالة نظامية وفق الأصول المهنية.
              </p>
              <p>
                للاستفسارات الرسمية يرجى التواصل عبر الهاتف {FIRM_INFO.phoneDisplay} أو البريد الإلكتروني {FIRM_INFO.email}.
              </p>
            </div>
          )}

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded bg-deep-navy text-pure-white font-label text-label-lg hover:bg-dark-navy transition-colors cursor-pointer"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
