import React from 'react';
import { Clock, Monitor, Shield } from 'lucide-react';

const FeaturesBar = () => {
  const features = [
    { icon: Clock, text: 'Monitoreo 24/7' },
    { icon: Monitor, text: 'Sistema Multiplataforma' },
    { icon: Shield, text: 'Bloqueo de Motor Automático' }
  ];

  return (
    <div className="bg-black py-12 min-h-[20vh] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-center items-center space-y-6 lg:space-y-0 lg:space-x-12">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center space-x-3 text-white">
              <feature.icon className="h-10 w-10 text-green-400" />
              <span className="font-medium text-xl">{feature.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesBar;