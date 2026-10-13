import { useState } from 'react';
import { Phone, Mail, MapPin, Contact as ContactIcon, AlertCircle } from 'lucide-react';
import { FaWhatsapp, FaFacebookF, FaLocationDot } from 'react-icons/fa6';
import { useLanguage } from '../../context/LanguageContext';
import { trackQuoteSubmission, trackPhoneClick, trackWhatsAppClick } from '../../utils/gtm';

const Contact = () => {
  const { t, dir } = useLanguage();
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
    }
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Full name is required.';
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required.';
    if (!form.message.trim()) newErrors.message = 'Message is required.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const lines = [
      'Hello SK Movers,',
      '',
      'I would like to request your service.',
      '',
      `Full Name: ${form.name.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
    ];
    if (form.email.trim()) lines.push(`Email: ${form.email.trim()}`);
    if (form.service) lines.push(`Service Required: ${form.service}`);
    if (form.message.trim()) lines.push(`Message: ${form.message.trim()}`);
    lines.push('');
    lines.push('Please contact me. Thank you.');

    trackQuoteSubmission({
      name: form.name.trim(),
      phone: form.phone.trim(),
      service: form.service,
    });

    const message = lines.join('\n');
    const waUrl = `https://wa.me/966547469226?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const services = [
    'Furniture Moving', 'House Shifting', 'Office Relocation',
    'Packing & Unpacking', 'Furniture Assembly', 'Furniture Disassembly',
    'Loading & Unloading', 'Safe Transportation', 'Storage Services',
  ];

  const contactInfo = [
    {
      icon: Phone,
      label: t.contact.phone,
      value: '+966 54 746 9226',
      href: 'tel:+966547469226',
    },
    {
      icon: Mail,
      label: t.contact.email,
      value: 'skmovers41@gmail.com',
      href: 'mailto:skmovers41@gmail.com',
    },
    {
      icon: MapPin,
      label: t.contact.location,
      value: t.contact.locationValue,
      href: 'https://maps.app.goo.gl/LL1CgQrLtKbwXKFF9',
    },
  ];

  return (
    <section
      id="contact"
      dir={dir}
      className="relative py-14 lg:py-20 overflow-hidden bg-slate-50 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-14" data-aos="fade-up">
          <div className="section-badge mx-auto mb-3.5 bg-amber-100 text-amber-900 border-amber-300 font-bold">
            <ContactIcon className="w-3.5 h-3.5 text-amber-700" />
            <span>{t.contact?.badge || 'Contact Us'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight mb-4">
            {t.contact?.title}{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #b45309 0%, #d97706 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {t.contact?.titleHighlight}
            </span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            {t.contact?.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Left: Contact Info + Map */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-5" data-aos="fade-right">
            {/* Contact cards */}
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => {
                  if (href.startsWith('tel:')) trackPhoneClick('contact_page_card');
                }}
                target={href.startsWith('http') ? '_blank' : '_self'}
                rel={href.startsWith('http') ? 'noopener noreferrer' : ''}
                className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 transition-all hover:-translate-y-0.5 hover:shadow-md shadow-xs group"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform bg-amber-50 border border-amber-200"
                >
                  <Icon className="w-5 h-5 text-amber-700" />
                </div>
                <div>
                  <div className="text-slate-500 text-xs font-bold mb-0.5">{label}</div>
                  <div className="text-slate-950 font-bold text-sm sm:text-base" dir="ltr">{value}</div>
                </div>
              </a>
            ))}

            {/* Social links */}
            <div className="grid grid-cols-3 gap-2.5">
              <a
                href="https://wa.me/966547469226"
                onClick={() => trackWhatsAppClick('contact_page_social', 'Contact Page Direct Chat')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 p-3.5 rounded-2xl text-center bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-50 transition-all text-xs font-bold shadow-xs"
              >
                <FaWhatsapp className="w-5 h-5 text-emerald-600" />
                <span>WhatsApp</span>
              </a>
              <a
                href="https://www.facebook.com/share/19KLfzBnrE/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 p-3.5 rounded-2xl text-center bg-white border border-blue-300 text-blue-800 hover:bg-blue-50 transition-all text-xs font-bold shadow-xs"
              >
                <FaFacebookF className="w-5 h-5 text-blue-600" />
                <span>Facebook</span>
              </a>
              <a
                href="https://maps.app.goo.gl/LL1CgQrLtKbwXKFF9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 p-3.5 rounded-2xl text-center bg-white border border-red-300 text-red-800 hover:bg-red-50 transition-all text-xs font-bold shadow-xs"
              >
                <FaLocationDot className="w-5 h-5 text-red-600" />
                <span>Maps</span>
              </a>
            </div>

            {/* Embedded Google Map */}
            <div
              className="map-container rounded-2xl overflow-hidden border border-slate-300 shadow-sm"
              style={{ height: '200px' }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3622.9484706956565!2d46.6752!3d24.7136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQyJzQ5LjAiTiA0NsKwNDAnMzAuNyJF!5e0!3m2!1sen!2ssa!4v1234567890"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SK Movers Location – Saudi Arabia"
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-3" data-aos="fade-left">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xl">
              <h3 className="text-slate-950 font-black text-lg sm:text-xl mb-5">Send Us a Message</h3>

              <form
                className="space-y-4"
                onSubmit={handleWhatsApp}
                aria-label="Contact form"
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-slate-800 text-xs font-bold mb-1" htmlFor="contact-name">
                      {t.contact.form.name} *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={t.contact.form.placeholder.name}
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 bg-slate-50 border border-slate-300 focus:outline-none focus:bg-white focus:border-amber-500 transition-all"
                    />
                    {errors.name && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-600 font-bold">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-slate-800 text-xs font-bold mb-1" htmlFor="contact-phone">
                      {t.contact.form.phone} *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder={t.contact.form.placeholder.phone}
                      dir="ltr"
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 bg-slate-50 border border-slate-300 focus:outline-none focus:bg-white focus:border-amber-500 transition-all"
                    />
                    {errors.phone && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-600 font-bold">
                        <AlertCircle className="w-3 h-3" /> {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-slate-800 text-xs font-bold mb-1" htmlFor="contact-email">
                    {t.contact.form.email}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder={t.contact.form.placeholder.email}
                    dir="ltr"
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 bg-slate-50 border border-slate-300 focus:outline-none focus:bg-white focus:border-amber-500 transition-all"
                  />
                </div>

                {/* Service */}
                <div>
                  <label className="block text-slate-800 text-xs font-bold mb-1" htmlFor="contact-service">
                    {t.contact.form.service}
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-slate-900 bg-slate-50 border border-slate-300 focus:outline-none focus:bg-white focus:border-amber-500 transition-all font-medium"
                  >
                    <option value="" className="bg-white">{t.contact.form.placeholder.service}</option>
                    {services.map((s) => (
                      <option key={s} value={s} className="bg-white">{s}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-slate-800 text-xs font-bold mb-1" htmlFor="contact-message">
                    {t.contact.form.message} *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder={t.contact.form.placeholder.message}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 bg-slate-50 border border-slate-300 focus:outline-none focus:bg-white focus:border-amber-500 transition-all resize-none"
                  />
                  {errors.message && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-600 font-bold">
                      <AlertCircle className="w-3 h-3" /> {errors.message}
                    </p>
                  )}
                </div>

                {/* WhatsApp Submit Button */}
                <button
                  type="submit"
                  id="whatsapp-submit-btn"
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-md shadow-emerald-700/20 border border-emerald-400/30 cursor-pointer active:scale-[0.98]"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </button>

                <p className="text-slate-500 text-xs text-center font-medium">
                  * Clicking the button will open WhatsApp with your details pre-filled.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
