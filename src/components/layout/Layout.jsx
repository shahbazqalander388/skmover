import Navbar from './Navbar';
import Footer from './Footer';
import ScrollProgress from '../ui/ScrollProgress';
import WhatsAppButton from '../ui/WhatsAppButton';
import MobileQuoteStickyBar from '../ui/MobileQuoteStickyBar';
import { useLanguage } from '../../context/LanguageContext';

const Layout = ({ children }) => {
  const { dir } = useLanguage();

  return (
    <div dir={dir} className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-amber-200 selection:text-slate-900 pb-12 md:pb-0">
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="flex-1" role="main">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileQuoteStickyBar />
    </div>
  );
};

export default Layout;
