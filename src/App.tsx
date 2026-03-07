import Hero from './components/Hero';
import WorkerScroller from './components/WorkerScroller';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ContactForm from './components/ContactForm';

function App() {
  return (
    <div className="min-h-screen text-brand-blue relative">
      
      {/* Fondo Fijo (Parallax Effect) usando la imagen proporcionada */}
      <div 
        className="fixed inset-0 z-[-2] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/edificio_fondo.png')" }}
      ></div>
      {/* Overlay oscuro para legibilidad */}
      <div className="fixed inset-0 z-[-1] bg-brand-blue/60 backdrop-blur-[1px]"></div>

      {/* 
        ====================================================
        COMPONENTE ESTRELLA: Operario animado en el Scroll
        ====================================================
      */}
      <WorkerScroller />

      {/* HEADER / NAVBAR Placeholder (Podrás añadir un logo y menú luego) */}
      <header className="fixed top-0 w-full z-50 bg-brand-blue/90 backdrop-blur-md border-b border-white/10 transition-all duration-300">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="font-black text-2xl text-brand-light tracking-tighter">
            LIMP<span className="text-brand-orange">VID</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#inicio" className="text-brand-light hover:text-brand-orange font-medium transition-colors">Inicio</a>
            <a href="#servicios" className="text-brand-light hover:text-brand-orange font-medium transition-colors">Servicios</a>
            <a href="#proyectos" className="text-brand-light hover:text-brand-orange font-medium transition-colors">Proyectos</a>
            <a href="#clientes" className="text-brand-light hover:text-brand-orange font-medium transition-colors">Clientes</a>
            <a href="#contacto" className="text-brand-light hover:text-brand-orange font-medium transition-colors">Contacto</a>
          </nav>
          <a href="#contacto" className="hidden md:block px-6 py-2 bg-brand-orange text-white font-bold rounded hover:bg-white hover:text-brand-orange transition-colors">
            Cotizar
          </a>
        </div>
      </header>

      <main>
        {/* SECCIÓN 1: Hero */}
        <Hero />

        {/* SECCIÓN 2: Servicios (Ejemplo largo para poder scrollear) */}
        <section id="servicios" className="py-32 bg-white/95 backdrop-blur-md relative overflow-hidden border-t-4 border-brand-orange">
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black text-brand-blue mb-4">NUESTROS SERVICIOS</h2>
              <div className="w-24 h-1 bg-brand-orange mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-gray-50 p-10 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-brand-blue/20 transition-all group">
                <div className="w-16 h-16 bg-brand-blue/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-blue transition-colors">
                  <div className="w-8 h-8 bg-brand-blue group-hover:bg-white rounded-sm transition-colors" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Limpieza de Fachadas</h3>
                <p className="text-gray-600">Restauramos el brillo original de tus edificios sin importar la altura o el material.</p>
              </div>

              {/* Card 2 */}
              <div className="bg-gray-50 p-10 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-brand-blue/20 transition-all group">
                <div className="w-16 h-16 bg-brand-orange/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-orange transition-colors">
                  <div className="w-8 h-8 bg-brand-orange group-hover:bg-white rounded-sm transition-colors" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Mantenimiento Industrial</h3>
                <p className="text-gray-600">Soluciones de limpieza profunda para naves industriales y estructuras complejas.</p>
              </div>

              {/* Card 3 */}
              <div className="bg-gray-50 p-10 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-brand-blue/20 transition-all group">
                <div className="w-16 h-16 bg-brand-blue/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-blue transition-colors">
                  <div className="w-8 h-8 bg-brand-blue group-hover:bg-white rounded-sm transition-colors" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Post-Construcción</h3>
                <p className="text-gray-600">Eliminación de residuos, pintura y cemento de ventanales nuevos.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 3: Galería/Proyectos */}
        <section id="proyectos" className="py-32 bg-gray-50/95 backdrop-blur-md">
          <div className="container mx-auto px-4">
             <div className="flex flex-col md:flex-row justify-between items-end mb-16">
               <div>
                 <h2 className="text-4xl md:text-5xl font-black text-brand-blue mb-4">PROYECTOS RECIENTES</h2>
                 <p className="text-gray-600 text-lg">Resultados que hablan por sí mismos.</p>
               </div>
               <button className="mt-6 md:mt-0 text-brand-orange font-bold hover:text-brand-blue transition-colors flex items-center">
                 Ver galería completa <span className="ml-2">→</span>
               </button>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="h-96 bg-gray-200 rounded-3xl overflow-hidden relative group">
                  <div className="absolute inset-0 bg-brand-blue/20 group-hover:bg-transparent transition-colors duration-500"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent translate-y-4 group-hover:translate-y-0 transition-transform">
                    <h4 className="text-white font-bold text-2xl">Torre Titanium</h4>
                    <p className="text-brand-orange">Limpieza 360° - 52 pisos</p>
                  </div>
               </div>
               <div className="h-96 bg-gray-300 rounded-3xl overflow-hidden relative group">
                  <div className="absolute inset-0 bg-brand-blue/20 group-hover:bg-transparent transition-colors duration-500"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent translate-y-4 group-hover:translate-y-0 transition-transform">
                    <h4 className="text-white font-bold text-2xl">Edificio Millenium</h4>
                    <p className="text-brand-orange">Restauración de cristales</p>
                  </div>
               </div>
             </div>
          </div>
        </section>

        {/* SECCIÓN 4: Clientes */}
        <section id="clientes" className="py-24 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-black text-brand-blue mb-4">QUIENES CONFÍAN EN NOSOTROS</h2>
            <div className="w-24 h-1 bg-brand-orange mx-auto mb-16"></div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60">
              <div className="h-16 flex items-center justify-center monochrome hover:grayscale-0 transition-all duration-300">
                <span className="text-xl font-bold font-serif">HOTEL MARRIOTT</span>
              </div>
              <div className="h-16 flex items-center justify-center monochrome hover:grayscale-0 transition-all duration-300">
                <span className="text-xl font-bold tracking-widest">CLÍNICA INDISA</span>
              </div>
              <div className="h-16 flex items-center justify-center monochrome hover:grayscale-0 transition-all duration-300">
                <span className="text-xl font-bold tracking-tighter">PARQUE ARAUCO</span>
              </div>
              <div className="h-16 flex items-center justify-center monochrome hover:grayscale-0 transition-all duration-300">
                <span className="text-xl font-bold text-gray-800">CENCOSUD</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 5: Contacto (Formulario) */}
        <ContactForm />

      </main>

      {/* FOOTER */}
      <Footer />

      {/* Floating Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
