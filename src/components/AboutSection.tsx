import React from 'react';
import { MessageCircle } from 'lucide-react';

const AboutSection = () => {
  const handleConsultar = () => {
    const message = "Hola! Me gustaría conocer más sobre su empresa y servicios GPS.";
    const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="nosotros" className="min-h-screen bg-gray-100 flex items-center py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Imagen */}
          <div>
            <img
              src="https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Sobre nosotros"
              className="w-full h-80 lg:h-[500px] object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Contenido */}
          <div>
            <div className="backdrop-blur-md bg-black/80 rounded-2xl border border-white/20 p-10 text-white">
              <h2 className="text-2xl lg:text-4xl font-bold mb-6">
                Sobre <span className="text-green-400">Nosotros</span>
              </h2>
              <p className="text-base lg:text-lg leading-relaxed text-gray-200 mb-6">
                Somos una empresa líder en tecnología GPS con más de 10 años de experiencia 
                en el mercado. Nos especializamos en brindar soluciones de rastreo y seguridad 
                vehicular de última generación.
              </p>
              <p className="text-base lg:text-lg leading-relaxed text-gray-200 mb-8">
                Nuestro compromiso es ofrecer productos de la más alta calidad, respaldados 
                por un servicio técnico especializado y atención al cliente 24/7. Protegemos 
                tu inversión con tecnología confiable y efectiva.
              </p>
              <button
                onClick={handleConsultar}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-200 flex items-center space-x-2"
              >
                <MessageCircle className="h-6 w-6" />
                <span>Consultar</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;