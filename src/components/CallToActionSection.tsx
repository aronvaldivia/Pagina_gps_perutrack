import React from 'react';
import { MessageCircle } from 'lucide-react';

const CallToActionSection = () => {
  const handleConsultar = () => {
    const message = "Hola! Me interesa conocer más sobre sus sistemas GPS. ¿Podrían brindarme más información?";
    const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center">
      {/* Video de fondo */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          className="w-full h-full object-cover"
        >
          <source src="https://mcusercontent.com/17635adc15e4488859eb5650d/files/ceb1e5a2-1172-7c3d-b52d-946969f1ee50/video_anime_vindax.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Cuadro de texto */}
          <div className="backdrop-blur-md bg-black/70 rounded-2xl border border-white/20 p-8">
            <h2 className="text-2xl lg:text-4xl font-bold text-white mb-6">
              ¿Listo para <span className="text-green-400">proteger</span> tu vehículo?
            </h2>
            <p className="text-lg lg:text-xl text-gray-200 mb-8 leading-relaxed">
              Únete a miles de clientes satisfechos que ya confían en nuestra tecnología GPS. 
              Obtén tranquilidad y seguridad las 24 horas del día.
            </p>
            <button
              onClick={handleConsultar}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-200 flex items-center space-x-2 text-lg"
            >
              <MessageCircle className="h-6 w-6" />
              <span>Consultar Ahora</span>
            </button>
          </div>

          {/* Imagen */}
          <div className="order-2 lg:order-2">
            <img
              src="https://images.pexels.com/photos/4173624/pexels-photo-4173624.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Tecnología GPS"
              className="w-full h-80 lg:h-96 object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;