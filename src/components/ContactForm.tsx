import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', company: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section id="contacto" className="py-24 bg-brand-blue relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-light/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-brand-light mb-4"
          >
            COTIZA TU PROYECTO
          </motion.h2>
          <div className="w-24 h-1 bg-brand-orange mx-auto mb-6"></div>
          <p className="text-brand-light/80 max-w-2xl mx-auto text-lg">
            Estamos listos para llegar a lo más alto por tu edificio. Déjanos tus datos y un especialista te contactará a la brevedad.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 overflow-hidden shadow-2xl">
          
          {/* Info Lateral */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-bold text-brand-light mb-8">Información de <span className="text-brand-orange">Contacto</span></h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-brand-orange/20 flex items-center justify-center mr-4 flex-shrink-0">
                    <Phone className="text-brand-orange w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-brand-light font-bold mb-1">Teléfono / WhatsApp</h4>
                    <p className="text-brand-light/70">+56 9 4943 8288</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-brand-orange/20 flex items-center justify-center mr-4 flex-shrink-0">
                    <Mail className="text-brand-orange w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-brand-light font-bold mb-1">Correo Electrónico</h4>
                    <a href="mailto:info@marketingcloud.cl" className="text-brand-light/70 hover:text-brand-orange transition-colors">info@limpiotuvidrio.cl</a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-brand-orange/20 flex items-center justify-center mr-4 flex-shrink-0">
                    <MapPin className="text-brand-orange w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-brand-light font-bold mb-1">Ubicación</h4>
                    <p className="text-brand-light/70">Santiago, Región Metropolitana<br/>Atención en todo Chile</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-brand-orange/10 border border-brand-orange/20 rounded-2xl">
              <p className="text-brand-light italic ">{'"'}La calidad y seguridad son nuestra altura operativa mínima.{'"'}</p>
            </div>
          </div>

          {/* Formulario */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-brand-light/80 text-sm font-medium mb-2">Nombre Completo *</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-brand-light focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
                    placeholder="Juan Pérez"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-brand-light/80 text-sm font-medium mb-2">Empresa / Edificio</label>
                  <input 
                    type="text" 
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-brand-light focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
                    placeholder="Comunidad Edificio Central"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-brand-light/80 text-sm font-medium mb-2">Correo Electrónico *</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-brand-light focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
                    placeholder="correo@empresa.cl"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-brand-light/80 text-sm font-medium mb-2">Teléfono *</label>
                  <input 
                    type="tel" 
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-brand-light focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
                    placeholder="+56 9 4943 8288"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-brand-light/80 text-sm font-medium mb-2">Detalles del Servicio *</label>
                <textarea 
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-brand-light focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors resize-none"
                  placeholder="Ej: Necesitamos limpieza de fachada de vidrio para un edificio de 15 pisos ubicado en Las Condes..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full py-4 rounded-xl flex items-center justify-center font-bold text-lg transition-all ${
                  submitted 
                    ? 'bg-green-500 text-white' 
                    : 'bg-brand-orange text-white hover:bg-[#ff8540] shadow-[0_0_20px_rgba(255,107,53,0.3)] hover:shadow-[0_0_30px_rgba(255,107,53,0.5)]'
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Enviando...
                  </span>
                ) : submitted ? (
                  '¡Mensaje Enviado Exitosamente!'
                ) : (
                  <span className="flex items-center">
                    Enviar Solicitud
                    <Send className="ml-2 w-5 h-5" />
                  </span>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;
