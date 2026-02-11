import React, { useState } from 'react';
import { MapPin, Phone, Mail, Printer, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const { name, email, subject, message } = formData;
    const finalSubject = subject || t.contact.form.subjects.quote;
    
    // Construct the email body for the mailto link
    const bodyContent = `Nom: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    
    // Create mailto link
    const mailtoLink = `mailto:info@lux-action.com?subject=${encodeURIComponent(`[Contact Web] ${finalSubject} - ${name}`)}&body=${encodeURIComponent(bodyContent)}`;
    
    // Open default email client
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="py-20 bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Details */}
          <div>
            <h2 className="text-4xl font-bold uppercase mb-8 border-b border-gray-700 pb-4 inline-block">
              {t.contact.title}
            </h2>
            <p className="text-gray-400 mb-10">
              {t.contact.desc}
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-lg font-bold text-white uppercase mb-1">{t.contact.info.headquarters}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Coopérative Errochd villa n°51 Local(C)<br/>
                    VIEUX KOUBA, ALGER
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-lg font-bold text-white uppercase mb-1">{t.contact.info.factory}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Draa El aze N° 28<br/>
                    Hammadi - Wilaya de Boumerdes
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-lg font-bold text-white uppercase mb-1">{t.contact.info.phone}</h4>
                    <p className="text-gray-400 text-sm">+213 21 28 33 55</p>
                    <p className="text-gray-400 text-sm">+213 24 86 02 64</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Printer className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-lg font-bold text-white uppercase mb-1">{t.contact.info.fax}</h4>
                    <p className="text-gray-400 text-sm">+213 21 28 33 62</p>
                    <p className="text-gray-400 text-sm">+213 24 86 03 33</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-lg font-bold text-white uppercase mb-1">{t.contact.info.email}</h4>
                  <a href="mailto:info@lux-action.com" className="text-gray-400 text-sm hover:text-accent transition-colors">
                    info@lux-action.com
                  </a>
                </div>
              </div>
            </div>
            
             <div className="mt-10 pt-8 border-t border-gray-800">
                <div className="flex space-x-8 text-xs text-gray-500">
                    <p>{t.contact.info.rc}: 0018570B02</p>
                    <p>{t.contact.info.nif}: 000216001857067</p>
                </div>
             </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-sm text-primary shadow-xl">
            <h3 className="text-2xl font-bold uppercase mb-6 flex items-center gap-2">
              {t.contact.form.title} <Mail className="w-5 h-5 text-accent" />
            </h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">{t.contact.form.name}</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-stone-50 border border-gray-300 p-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all" 
                  placeholder={t.contact.form.namePlaceholder} 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">{t.contact.form.email}</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-stone-50 border border-gray-300 p-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all" 
                  placeholder={t.contact.form.emailPlaceholder} 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">{t.contact.form.subject}</label>
                <select 
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-stone-50 border border-gray-300 p-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                >
                  <option value="" disabled selected>{t.contact.form.subject}</option>
                  <option value={t.contact.form.subjects.quote}>{t.contact.form.subjects.quote}</option>
                  <option value={t.contact.form.subjects.tech}>{t.contact.form.subjects.tech}</option>
                  <option value={t.contact.form.subjects.partnership}>{t.contact.form.subjects.partnership}</option>
                  <option value={t.contact.form.subjects.other}>{t.contact.form.subjects.other}</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">{t.contact.form.message}</label>
                <textarea 
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-stone-50 border border-gray-300 p-3 h-32 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none" 
                  placeholder={t.contact.form.messagePlaceholder}
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-primary hover:bg-primary-light text-white font-bold uppercase py-4 tracking-wider transition-colors flex justify-center items-center gap-2 group"
              >
                {t.contact.form.btn} <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;