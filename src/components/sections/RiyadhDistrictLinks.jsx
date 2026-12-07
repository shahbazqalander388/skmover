import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Navigation, ArrowUpRight, Compass, ShieldCheck } from 'lucide-react';
import { RIYADH_ZONES, getDistrictsByZone, RIYADH_DISTRICTS } from '../../data/riyadhDistricts';
import { useLanguage } from '../../context/LanguageContext';

const zoneArabic = {
  'North Riyadh': 'شمال الرياض',
  'East Riyadh': 'شرق الرياض',
  'Central & West': 'وسط وغرب الرياض',
  'South Riyadh': 'جنوب الرياض',
};

const zoneBadgeColor = {
  'North Riyadh': 'bg-blue-50 border-blue-200 text-blue-900',
  'East Riyadh': 'bg-emerald-50 border-emerald-200 text-emerald-900',
  'Central & West': 'bg-purple-50 border-purple-200 text-purple-900',
  'South Riyadh': 'bg-amber-50 border-amber-200 text-amber-900',
};

const RiyadhDistrictLinks = ({ className = '' }) => {
  const { dir, localizePath } = useLanguage();
  const [activeTab, setActiveTab] = useState('all');
  const districtsByZone = getDistrictsByZone();

  return (
    <section
      id="riyadh-districts"
      dir={dir}
      className={`relative py-14 lg:py-20 overflow-hidden bg-slate-50 border-y border-slate-200 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header - 100% Preserved SEO Text */}
        <div className="text-center mb-10 sm:mb-12" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-900 bg-amber-100 border border-amber-300 mb-3.5">
            <Compass className="w-3.5 h-3.5 text-amber-700" />
            <span>Hyper-Local Riyadh Moving Directory</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight mb-3.5">
            Riyadh Neighborhoods &amp; Service Areas
          </h2>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            Direct 30-minute truck dispatch and certified movers available across all 18 major Riyadh districts. Select your neighborhood for instant quotes.
          </p>

          {/* Zone Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-slate-950 text-white shadow-sm'
                  : 'bg-white border border-slate-300 text-slate-800 hover:bg-slate-100'
              }`}
            >
              All Zones ({RIYADH_DISTRICTS.length})
            </button>
            {RIYADH_ZONES.map((zone) => (
              <button
                key={zone}
                onClick={() => setActiveTab(zone)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === zone
                    ? 'bg-slate-950 text-white shadow-sm'
                    : 'bg-white border border-slate-300 text-slate-800 hover:bg-slate-100'
                }`}
              >
                {zone} ({zoneArabic[zone]})
              </button>
            ))}
          </div>
        </div>

        {/* Zones Grid */}
        <div className="space-y-8">
          {RIYADH_ZONES.filter((zone) => activeTab === 'all' || activeTab === zone).map(
            (zone) => {
              const districts = districtsByZone[zone] || [];

              return (
                <div
                  key={zone}
                  data-aos="fade-up"
                  className="p-5 sm:p-7 rounded-3xl bg-white border border-slate-200 shadow-sm"
                >
                  {/* Zone Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3.5 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800">
                        <Navigation className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-slate-950 leading-tight">
                          {zone}
                        </h3>
                        <span className="text-xs text-amber-700 font-arabic font-semibold">
                          {zoneArabic[zone]}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-bold border ${zoneBadgeColor[zone]}`}
                    >
                      {districts.length} Neighborhoods
                    </span>
                  </div>

                  {/* Links Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {districts.map((district) => (
                      <Link
                        key={district.slug}
                        to={localizePath(`/riyadh/${district.slug}`)}
                        className="p-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 hover:bg-amber-50/30 transition-all duration-200 group flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <MapPin className="w-4 h-4 text-amber-600 shrink-0 group-hover:scale-110 transition-transform" />
                          <div className="truncate">
                            <span className="text-xs sm:text-sm font-bold text-slate-950 group-hover:text-amber-900 transition-colors block truncate">
                              نقل عفش {district.nameAr} ({district.nameEn})
                            </span>
                            <span className="text-[11px] text-slate-500 font-medium block truncate">
                              {district.dispatchTime} dispatch • {district.postalCode}
                            </span>
                          </div>
                        </div>

                        <div className="w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-600 group-hover:text-amber-700 transition-all shrink-0 ml-2 rtl:ml-0 rtl:mr-2">
                          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }
          )}
        </div>

        {/* Trust Banner */}
        <div className="mt-10 text-center p-5 rounded-2xl bg-white border border-slate-200 max-w-2xl mx-auto flex items-center justify-center gap-3 shadow-xs">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
          <p className="text-xs sm:text-sm text-slate-700 font-medium">
            All moves in Riyadh include 100% safe transit guarantee, furniture disassembly, and professional bubble wrapping.
          </p>
        </div>
      </div>
    </section>
  );
};

export default RiyadhDistrictLinks;
