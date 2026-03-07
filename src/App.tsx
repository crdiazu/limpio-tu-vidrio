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

        {/* SECCIÓN 2: Servicios (Actualizados con fotos de stock y textos nuevos) */}
        <section id="servicios" className="py-32 bg-white/95 backdrop-blur-md relative overflow-hidden border-t-4 border-brand-orange">
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black text-brand-blue mb-4">NUESTROS SERVICIOS</h2>
              <div className="w-24 h-1 bg-brand-orange mx-auto mb-8"></div>
              <p className="text-gray-600 max-w-3xl mx-auto text-lg">
                Ofrecemos una amplia gama de servicios especializados en limpieza y mantenimiento para satisfacer las necesidades tanto de clientes residenciales como industriales:
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {/* Card 1: Vidrios en Altura */}
              <div className="bg-white rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all group overflow-hidden flex flex-col">
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-brand-blue/10 group-hover:bg-transparent transition-colors z-10"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1541888046425-d81bb19240f5?auto=format&fit=crop&q=80&w=800" 
                    alt="Limpieza de Vidrios en Altura" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 md:p-10 flex-grow flex flex-col">
                  <h3 className="text-3xl font-bold mb-4 text-brand-blue">Limpieza de Vidrios en Altura</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Nuestro equipo está capacitado para limpiar ventanas y fachadas de edificios de gran altura, garantizando una apariencia impecable y la máxima seguridad en cada proyecto.
                  </p>
                </div>
              </div>

              {/* Card 2: Paneles Solares */}
              <div className="bg-white rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all group overflow-hidden flex flex-col">
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-brand-blue/10 group-hover:bg-transparent transition-colors z-10"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1509391366360-1e97b524dba2?auto=format&fit=crop&q=80&w=800" 
                    alt="Limpieza de Paneles Solares" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 md:p-10 flex-grow flex flex-col">
                  <h3 className="text-3xl font-bold mb-4 text-brand-blue">Limpieza de Paneles Solares</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Entendemos la importancia de mantener los paneles solares libres de suciedad para asegurar su eficiencia energética. Utilizamos métodos no abrasivos que preservan la integridad de los paneles mientras optimizan su rendimiento.
                  </p>
                </div>
              </div>

              {/* Card 3: Mantenimiento de Fachadas */}
              <div className="bg-white rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all group overflow-hidden flex flex-col">
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-brand-blue/10 group-hover:bg-transparent transition-colors z-10"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800" 
                    alt="Mantenimiento de Fachadas" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 md:p-10 flex-grow flex flex-col">
                  <h3 className="text-3xl font-bold mb-4 text-brand-blue">Mantenimiento de Fachadas</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Ofrecemos servicios de limpieza y mantenimiento de fachadas, eliminando contaminantes y restaurando la estética original de las estructuras, lo que contribuye a la valorización de su propiedad.
                  </p>
                </div>
              </div>

              {/* Card 4: Estructuras Delicadas */}
              <div className="bg-white rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all group overflow-hidden flex flex-col">
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-brand-blue/10 group-hover:bg-transparent transition-colors z-10"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1504307651254-35680f356f12?auto=format&fit=crop&q=80&w=800" 
                    alt="Estructuras Delicadas" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 md:p-10 flex-grow flex flex-col">
                  <h3 className="text-3xl font-bold mb-4 text-brand-blue">Estructuras Delicadas</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Atendemos superficies que requieren un cuidado especial, tanto en industrias como residencias, utilizando técnicas adaptadas para garantizar su preservación y limpieza efectiva.
                  </p>
                </div>
              </div>
            </div>

            {/* Metodologías y Certificaciones extraídas del MD */}
            <div className="mt-24 p-8 md:p-12 bg-gray-50 rounded-3xl border border-gray-200">
              <div className="text-center mb-12">
                <h3 className="text-2xl md:text-4xl font-black text-brand-blue mb-4">TECNOLOGÍAS Y MÉTODOS</h3>
                <p className="text-gray-600">Empleamos tecnologías de vanguardia y métodos seguros para asegurar resultados de alta calidad.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <h4 className="text-xl font-bold text-brand-orange mb-3">Equipos Especializados</h4>
                  <p className="text-gray-600 text-sm">Utilizamos plataformas elevadoras, sistemas de cuerdas y otros equipos especializados para acceder a áreas de difícil alcance garantizando la seguridad.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-brand-orange mb-3">Productos Ecológicos</h4>
                  <p className="text-gray-600 text-sm">Nuestros productos son biodegradables y seguros para el medio ambiente, asegurando limpieza sin comprometer la salud del planeta.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-brand-orange mb-3">Personal Certificado</h4>
                  <p className="text-gray-600 text-sm">Nuestro equipo cuenta con certificaciones reconocidas para realizar trabajos en altura, asegurando el cumplimiento de estrictas normativas de seguridad.</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* SECCIÓN 3: Casos de Éxito y Testimonios */}
        <section id="testimonios" className="py-32 bg-gray-50/95 backdrop-blur-md">
          <div className="container mx-auto px-4">
             <div className="text-center mb-20">
               <h2 className="text-4xl md:text-5xl font-black text-brand-blue mb-4">CASOS DE ÉXITO</h2>
               <div className="w-24 h-1 bg-brand-orange mx-auto mb-8"></div>
               <p className="text-gray-600 text-lg max-w-2xl mx-auto">La satisfacción de nuestros clientes es nuestro mayor logro. A continuación, compartimos algunas experiencias destacadas.</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
               {/* Testimonio 1 */}
               <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 relative">
                  <div className="absolute top-8 right-8 text-brand-orange/20">
                    <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 32 32"><path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z"></path></svg>
                  </div>
                  <h4 className="text-brand-blue font-bold text-xl mb-4">Edificio Corporativo en Santiago</h4>
                  <p className="text-gray-600 mb-8 relative z-10 italic leading-relaxed">"Contratamos sus servicios para la limpieza de nuestra fachada de vidrio de 15 pisos. El resultado fue excepcional; la transparencia y brillo de las ventanas mejoraron notablemente. Además, el equipo demostró profesionalismo y respeto por las normas de seguridad en todo momento."</p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-brand-blue rounded-full flex items-center justify-center text-white font-bold mr-4">ML</div>
                    <div>
                      <p className="font-bold text-brand-blue">María López</p>
                      <p className="text-sm text-brand-orange">Gerente de Operaciones</p>
                    </div>
                  </div>
               </div>

               {/* Testimonio 2 */}
               <div className="bg-brand-blue p-10 rounded-3xl shadow-xl relative text-white">
                  <div className="absolute top-8 right-8 text-white/10">
                    <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 32 32"><path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z"></path></svg>
                  </div>
                  <h4 className="text-brand-orange font-bold text-xl mb-4">Planta Industrial en Valparaíso</h4>
                  <p className="text-gray-300 mb-8 relative z-10 italic leading-relaxed">"Necesitábamos una limpieza exhaustiva de nuestras estructuras delicadas en la planta. Su equipo realizó el trabajo sin interrumpir nuestras operaciones y con una atención al detalle impresionante. Los recomendamos ampliamente."</p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-blue font-bold mr-4">JM</div>
                    <div>
                      <p className="font-bold text-white">Jorge Martínez</p>
                      <p className="text-sm text-brand-orange">Supervisor de Mantenimiento</p>
                    </div>
                  </div>
               </div>
             </div>
          </div>
        </section>

        {/* SECCIÓN 3.5: Blog Educativo */}
        <section id="blog" className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <span className="text-brand-orange font-bold tracking-wider uppercase text-sm">Blog Educativo</span>
              <h2 className="text-3xl md:text-4xl font-black text-brand-blue mt-2 mb-4">CONOCIMIENTO EXPERTO</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">En nuestro blog, compartimos información valiosa para el cuidado y mantenimiento de sus instalaciones.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 border border-gray-100 rounded-3xl hover:border-brand-orange/50 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-brand-orange/10 rounded-2xl flex items-center justify-center mb-6 text-brand-orange">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <h4 className="text-xl font-bold text-brand-blue mb-3">Mantenimiento Preventivo</h4>
                <p className="text-gray-600 text-sm leading-relaxed">El mantenimiento regular de sus instalaciones no solo prolonga la vida útil de las estructuras, sino que también previene costos elevados por reparaciones inesperadas.</p>
              </div>

              <div className="p-8 border border-brand-blue/10 rounded-3xl bg-brand-blue/5 hover:bg-brand-blue/10 transition-all">
                <div className="w-12 h-12 bg-brand-blue/20 rounded-2xl flex items-center justify-center mb-6 text-brand-blue">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                </div>
                <h4 className="text-xl font-bold text-brand-blue mb-3">Limpieza Profesional</h4>
                <p className="text-gray-600 text-sm leading-relaxed">Una limpieza realizada por profesionales garantiza la eliminación de contaminantes que pueden afectar la salud y el bienestar de los ocupantes, mejorando la apariencia.</p>
              </div>

              <div className="p-8 border border-gray-100 rounded-3xl hover:border-brand-orange/50 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-brand-orange/10 rounded-2xl flex items-center justify-center mb-6 text-brand-orange">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                </div>
                <h4 className="text-xl font-bold text-brand-blue mb-3">Cuidado de Propiedades</h4>
                <p className="text-gray-600 text-sm leading-relaxed">Recomendaciones prácticas para mantener sus instalaciones en óptimas condiciones, identificando señales de desgaste que requieren atención especializada.</p>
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
