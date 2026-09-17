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
  'North Riyadh': 'from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-300',
  'East Riyadh': 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/30 text-emerald-300',
  'Central & West': 'from-purple-500/20 to-purple-600/10 border-purple-500/30 text-purple-300',
  'South Riyadh': 'from-amber-500/20 to-amber-600/10 border-amber-500/30 text-amber-300',
};

const RiyadhDistrictLinks = ({ className = '' }) => {
  const { dir } = useLanguage();
  const [activeTab, setActiveTab] = useState('all');
  const districtsByZone = getDistrictsByZone();

  return (
    <section
      id="riyadh-districts"
      dir={dir}
      className={`relative py-20 lg:py-28 overflow-hidden bg-[#090f1f] ${className}`}
    >
      {/* Background patterns */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #f97316, transparent)', filter: 'blur(80px)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold text-blue-300 bg-blue-500/10 border border-blue-500/20 mb-4">
            <Compass className="w-3.5 h-3.5 text-blue-400" />
            <span>Hyper-Local Riyadh Moving Directory</span>
          </div>

          <h2 className="section-title text-white mb-4">
            Riyadh Neighborhoods &amp; Service Areas
          </h2>

          <p className="section-subtitle mx-auto max-w-2xl">
            Direct 30-minute truck dispatch and certified movers available across all 18 major Riyadh districts. Select your neighborhood for instant quotes.
          </p>

          {/* Zone Filter Tabs for Mobile & Quick Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'all'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              All Zones ({RIYADH_DISTRICTS.length})
            </button>
            {RIYADH_ZONES.map((zone) => (
              <button
                key={zone}
                onClick={() => setActiveTab(zone)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === zone
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {zone} ({zoneArabic[zone]})
              </button>
            ))}
          </div>
        </div>

        {/* Zones Grid */}
        <div className="space-y-10">
          {RIYADH_ZONES.filter((zone) => activeTab === 'all' || activeTab === zone).map(
            (zone) => {
              const districts = districtsByZone[zone] || [];

              return (
                <div
                  key={zone}
                  data-aos="fade-up"
                  className="p-6 sm:p-8 rounded-3xl bg-white/[0.02] border border-white/[0.07] backdrop-blur-md"
                >
                  {/* Zone Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                        <Navigation className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white leading-tight">
                          {zone}
                        </h4>
                        <span className="text-xs text-orange-400 font-arabic">
                          {zoneArabic[zone]}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-medium border bg-gradient-to-r ${zoneBadgeColor[zone]}`}
                    >
                      {districts.length} Neighborhoods
                    </span>
                  </div>

                  {/* Links Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {districts.map((district) => (
                      <Link
                        key={district.slug}
                        to={`/riyadh/${district.slug}`}
                        className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-blue-500/40 hover:bg-blue-950/20 transition-all duration-200 group flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <MapPin className="w-4 h-4 text-blue-400 shrink-0 group-hover:scale-110 transition-transform" />
                          <div className="truncate">
                            {/* Bilingual Anchor: نقل عفش حي [Arabic] ([English]) */}
                            <span className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors block truncate">
                              نقل عفش {district.nameAr} ({district.nameEn})
                            </span>
                            <span className="text-[11px] text-gray-400 block truncate">
                              {district.dispatchTime} dispatch • {district.postalCode}
                            </span>
                          </div>
                        </div>

                        <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-gray-500 group-hover:text-orange-400 group-hover:bg-orange-500/10 transition-all shrink-0 ml-2">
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

        {/* Bottom Trust Micro-banner */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-gradient-to-r from-blue-950/30 via-slate-900/50 to-blue-950/30 border border-blue-500/20 max-w-2xl mx-auto flex items-center justify-center gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <p className="text-xs sm:text-sm text-gray-300">
            All moves in Riyadh include 100% safe transit guarantee, furniture disassembly, and professional bubble wrapping.
          </p>
        </div>
      </div>
    </section>
  );
};

export default RiyadhDistrictLinks;
