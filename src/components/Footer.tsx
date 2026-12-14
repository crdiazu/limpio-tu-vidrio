import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-blue text-brand-light pt-16 pb-8 border-t border-brand-orange/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-2xl font-bold font-sans text-brand-light tracking-tight">
              LIMPIO TU <span className="text-brand-orange">VIDRIO</span>
            </h3>
            <p className="text-brand-light/80 mt-4 max-w-sm">
              Líderes en limpieza industrial y lavado de vidrios en altura. 
              Desafiamos la gravedad con seguridad, profesionalismo y tecnología punta para resultados impecables.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-light/10 flex items-center justify-center hover:bg-brand-orange transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-light/10 flex items-center justify-center hover:bg-brand-orange transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-light/10 flex items-center justify-center hover:bg-brand-orange transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-4 md:pl-10">
            <h4 className="text-lg font-semibold text-brand-light uppercase tracking-wider mb-2 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-0.5 after:bg-brand-orange">
              Enlaces
            </h4>
            <ul className="space-y-3 mt-4">
              <li><a href="#inicio" className="text-brand-light/80 hover:text-brand-orange transition-colors flex items-center"><span className="mr-2">›</span> Inicio</a></li>
              <li><a href="#servicios" className="text-brand-light/80 hover:text-brand-orange transition-colors flex items-center"><span className="mr-2">›</span> Nuestros Servicios</a></li>
              <li><a href="#nosotros" className="text-brand-light/80 hover:text-brand-orange transition-colors flex items-center"><span className="mr-2">›</span> Quiénes Somos</a></li>
              <li><a href="#contacto" className="text-brand-light/80 hover:text-brand-orange transition-colors flex items-center"><span className="mr-2">›</span> Contáctanos</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-lg font-semibold text-brand-light uppercase tracking-wider mb-2 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-0.5 after:bg-brand-orange">
              Contacto
            </h4>
            <ul className="space-y-4 mt-4">
              <li className="flex items-start text-brand-light/80">
                <MapPin className="text-brand-orange mr-3 mt-1 flex-shrink-0" size={20} />
                <span>Santiago, Chile</span>
              </li>
              <li className="flex items-center text-brand-light/80">
                <Phone className="text-brand-orange mr-3 flex-shrink-0" size={20} />
                <a href="tel:+56949438288" className="hover:text-brand-orange transition-colors">+56 9 4943 8288</a>
              </li>
              <li className="flex items-center text-brand-light/80">
                <Mail className="text-brand-orange mr-3 flex-shrink-0" size={20} />
                <a href="mailto:info@marketingcloud.cl" className="hover:text-brand-orange transition-colors">info@limpiotuvidrio.cl</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brand-light/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-brand-light/60">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center md:text-left">
            <p>© {new Date().getFullYear()} Limpio Tu Vidrio SPA. Todos los derechos reservados.</p>
            <span className="hidden sm:inline text-brand-light/30">|</span>
            <p>
              Desarrollado por{' '}
              <a
                href="https://marketingcloud.cl"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-orange hover:underline font-medium"
              >
                Marketing Cloud para Pymes
              </a>
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="https://marketingcloud.cl" target="_blank" rel="noopener noreferrer" className="hover:text-brand-light transition-colors">Marketing Cloud</a>
            <a href="#servicios" className="hover:text-brand-light transition-colors">Servicios</a>
            <a href="#contacto" className="hover:text-brand-light transition-colors">Cotizar</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
