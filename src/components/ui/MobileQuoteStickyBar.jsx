import { useLanguage } from '../../context/LanguageContext';

const MobileQuoteStickyBar = () => {
  const { language } = useLanguage();

  const handleScrollToQuote = () => {
    const quoteElement = document.getElementById('quote-form');
    if (quoteElement) {
      const navOffset = 95;
      const elementPosition = quoteElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });

      setTimeout(() => {
        const firstInput = quoteElement.querySelector('input[name="pickup"]');
        if (firstInput) firstInput.focus();
      }, 400);
    }
  };

  const isAr = language === 'ar';
  const isUr = language === 'ur';

  const label = isAr ? 'احصل على تسعيرة' : isUr ? 'کوٹیشن حاصل کریں' : 'Get a Quote';

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-gradient-to-t from-black/20 to-transparent pointer-events-none p-0">
      <div className="pointer-events-auto w-full">
        <button
          onClick={handleScrollToQuote}
          className="w-full py-3 px-6 bg-[#ff7a00] hover:bg-[#ea6a00] active:bg-[#d65f00] text-white font-extrabold text-base tracking-wide shadow-2xl cursor-pointer transition-colors flex items-center justify-center border-t border-orange-400/40"
        >
          {label}
        </button>
      </div>
    </div>
  );
};

export default MobileQuoteStickyBar;
