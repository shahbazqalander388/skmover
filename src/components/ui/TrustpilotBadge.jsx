import { useLanguage } from '../../context/LanguageContext';

const TrustpilotBadge = ({ className = '' }) => {
  const { language } = useLanguage();

  const isAr = language === 'ar';
  const isUr = language === 'ur';

  const ratingLabel = isAr
    ? 'تقييم 4.8 بناءً على أكثر من 1000 عملية نقل'
    : isUr
    ? '4.8 ریٹنگ (1000+ کامیاب منتقلیوں پر مبنی)'
    : '4.8 Rating based on 1K+ Moves';

  return (
    <div
      className={`inline-flex flex-col items-center justify-center bg-white rounded-xl px-4 py-2 sm:py-2.5 shadow-md border border-slate-200/90 text-center select-none ${className}`}
    >
      {/* Trustpilot Brand Header */}
      <div className="flex items-center gap-1.5 mb-1.5">
        <svg
          className="w-5 h-5 text-[#00b67a] shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
        <span className="font-black text-slate-900 tracking-tight text-sm sm:text-base leading-none">
          Trustpilot
        </span>
      </div>

      {/* 5 Green Rating Star Squares */}
      <div className="flex items-center gap-1 mb-1">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-[#00b67a] rounded-[2px] flex items-center justify-center shadow-2xs"
          >
            <svg
              className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white fill-white"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
        ))}
      </div>

      {/* Subtext */}
      <span className="text-[11px] sm:text-xs text-slate-600 font-semibold tracking-tight">
        {ratingLabel}
      </span>
    </div>
  );
};

export default TrustpilotBadge;
