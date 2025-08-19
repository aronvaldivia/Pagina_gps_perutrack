import React, { useState, useEffect } from 'react';
import { Send } from 'lucide-react';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    mensaje: ''
  });

  const slides = [
    'https://mcusercontent.com/17635adc15e4488859eb5650d/images/641ca8ac-3833-d24a-ec17-50eb7ee1e17d.png',
    'https://mcusercontent.com/17635adc15e4488859eb5650d/images/f797a5ce-5bb6-8622-3fae-b4d87e67e6e3.png',
    'https://mcusercontent.com/17635adc15e4488859eb5650d/images/7c349bd3-30df-0ee0-105b-f416ea6cbda2.png'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hola! Mi nombre es ${formData.nombre}, mi correo es ${formData.correo}. ${formData.mensaje}`;
    const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="inicio" className="relative min-h-screen overflow-hidden">
      {/* Slider */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 min-h-fit lg:min-h-[600px] ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
        ))}
      </div>

      {/* Formulario */}
      <div className="absolute top-1/2 right-4 lg:right-8 transform -translate-y-1/2 w-72 lg:w-80">
        <div className="backdrop-blur-md bg-white/10 rounded-2xl border border-white/20 p-6 shadow-xl">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Contactanos</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="nombre"
              placeholder="Nombre"
              value={formData.nombre}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 bg-white rounded-lg border-0 focus:ring-2 focus:ring-green-500 outline-none transition-all"
            />
            <input
              type="email"
              name="correo"
              placeholder="Correo electrónico"
              value={formData.correo}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 bg-white rounded-lg border-0 focus:ring-2 focus:ring-green-500 outline-none transition-all"
            />
            <textarea
              name="mensaje"
              placeholder="Mensaje"
              rows={4}
              value={formData.mensaje}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 bg-white rounded-lg border-0 focus:ring-2 focus:ring-green-500 outline-none resize-none transition-all"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <Send className="h-5 w-5" />
              <span>Enviar por WhatsApp</span>
            </button>
          </form>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="absolute inset-0 flex items-center justify-start pl-4 lg:pl-8">
        <div className="text-white max-w-2xl">
          <h1 className="text-3xl lg:text-5xl font-bold mb-4">
            Sistemas GPS <br />
            <span className="text-green-400">Profesionales</span>
          </h1>
          <p className="text-lg lg:text-xl mb-8 text-gray-200">
            Protege tu vehículo con la mejor tecnología de rastreo GPS del mercado
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;