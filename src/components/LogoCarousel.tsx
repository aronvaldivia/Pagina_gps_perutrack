import React from 'react';
import { useNavigate } from 'react-router-dom';

const LogoCarousel = () => {
  const navigate = useNavigate();

  const logos = [
    { id: 'partner-1', name: 'TechCorp Solutions', image: 'https://images.pexels.com/photos/5202953/pexels-photo-5202953.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop' },
    { id: 'partner-2', name: 'Global Systems', image: 'https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop' },
    { id: 'partner-3', name: 'Innovation Labs', image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop' },
    { id: 'partner-4', name: 'Digital Partners', image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop' },
    { id: 'partner-5', name: 'Smart Technologies', image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop' },
    { id: 'partner-6', name: 'Future Systems', image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop' }
  ];

  const handleLogoClick = (partnerId: string) => {
    navigate(`/socio/${partnerId}`);
  };

  return (
    <section className="py-16 bg-gray-50 min-h-[30vh] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl lg:text-4xl font-bold text-gray-900">Nuestros Socios</h3>
        </div>
        
        <div className="overflow-hidden">
          <div className="flex animate-scroll space-x-12">
            {/* Primera secuencia */}
            {logos.map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 cursor-pointer transition-transform duration-200 hover:scale-110"
                onClick={() => handleLogoClick(logo.id)}
              >
                <img
                  src={logo.image}
                  alt={logo.name}
                  className="h-20 w-40 object-cover rounded-lg grayscale hover:grayscale-0 transition-all duration-200"
                />
              </div>
            ))}
            {/* Segunda secuencia para efecto continuo */}
            {logos.map((logo, index) => (
              <div
                key={`duplicate-${index}`}
                className="flex-shrink-0 cursor-pointer transition-transform duration-200 hover:scale-110"
                onClick={() => handleLogoClick(logo.id)}
              >
                <img
                  src={logo.image}
                  alt={logo.name}
                  className="h-20 w-40 object-cover rounded-lg grayscale hover:grayscale-0 transition-all duration-200"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default LogoCarousel;