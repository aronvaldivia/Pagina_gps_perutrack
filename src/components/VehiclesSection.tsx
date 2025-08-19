import React, { useState } from 'react';

const VehiclesSection = () => {
  const [activeVehicle, setActiveVehicle] = useState(0);

  const vehicles = [
    {
      type: 'moto',
      image: 'https://mcusercontent.com/17635adc15e4488859eb5650d/images/2e2b0b7c-d1b5-f963-d36b-1fa346fe91ce.png',
      buttonImage: 'https://images.pexels.com/photos/2116475/pexels-photo-2116475.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      title: 'Motocicletas',
      description: 'Sistema GPS especializado para motocicletas con tecnología anti-robo avanzada. Incluye alertas de movimiento, seguimiento en tiempo real y función de pánico.'
    },
    {
      type: 'carro',
      image: 'https://mcusercontent.com/17635adc15e4488859eb5650d/images/8af88042-c1a1-7827-ca05-a5fb6b67c983.png',
      buttonImage: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      title: 'Automóviles',
      description: 'Rastreo GPS completo para automóviles con funciones de geolocalización, historial de rutas, control de velocidad y notificaciones inteligentes.'
    },
    {
      type: 'camioneta',
      image: 'https://mcusercontent.com/17635adc15e4488859eb5650d/images/f4504b5f-3f94-6667-2f21-6b01f8fb139c.png',
      buttonImage: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      title: 'Camionetas',
      description: 'Solución GPS robusta para camionetas y SUVs con monitoreo de combustible, control de temperatura y seguimiento de carga.'
    },
    {
      type: 'bus',
      image: 'https://mcusercontent.com/17635adc15e4488859eb5650d/images/fe2fd051-9eca-5e12-08c8-21ff3301a1d3.png',
      buttonImage: 'https://images.pexels.com/photos/1031698/pexels-photo-1031698.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      title: 'Autobuses',
      description: 'Sistema GPS para transporte público con control de pasajeros, rutas optimizadas, botón de pánico y monitoreo de conductor.'
    }
  ];

  return (
    <section className="min-h-screen bg-gray-100 flex items-center py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Imagen */}
          <div className="order-2 lg:order-1">
            <img
              src={vehicles[activeVehicle].image}
              alt={vehicles[activeVehicle].title}
              className="w-full h-96 lg:h-[500px] object-cover rounded-2xl shadow-lg transition-all duration-500"
            />
          </div>

          {/* Contenido */}
          <div className="order-1 lg:order-2">
            {/* Botones de vehículos */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {vehicles.map((vehicle, index) => (
                <button
                  key={index}
                  onClick={() => setActiveVehicle(index)}
                  className={`aspect-square rounded-xl border-2 transition-all duration-300 overflow-hidden ${
                    activeVehicle === index
                      ? 'border-green-500 bg-green-50 shadow-lg scale-105'
                      : 'border-gray-300 bg-white hover:border-green-300 hover:bg-green-50'
                  }`}
                >
                  <img
                    src={vehicle.buttonImage}
                    alt={vehicle.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Información del vehículo */}
            <div className="backdrop-blur-md bg-black/80 rounded-2xl border border-white/20 p-8 text-white">
              <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-green-400">
                {vehicles[activeVehicle].title}
              </h3>
              <p className="text-base lg:text-lg leading-relaxed text-gray-200">
                {vehicles[activeVehicle].description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VehiclesSection;