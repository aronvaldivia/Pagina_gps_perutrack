import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Globe, Phone, Mail } from 'lucide-react';

const PartnerDetail = () => {
  const { partnerId } = useParams();
  const navigate = useNavigate();

  const partnerData: { [key: string]: any } = {
    'partner-1': {
      name: 'TechCorp Solutions',
      image: 'https://images.pexels.com/photos/5202953/pexels-photo-5202953.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: `TechCorp Solutions es nuestro socio estratégico líder en desarrollo de software y soluciones tecnológicas avanzadas para sistemas GPS.

      Servicios que ofrece:
      • Desarrollo de aplicaciones móviles personalizadas
      • Integración de sistemas GPS con plataformas empresariales
      • Soluciones de Big Data para análisis de rutas
      • Inteligencia artificial para optimización de flotas
      • Soporte técnico especializado 24/7
      • Capacitación técnica para equipos de trabajo

      Con más de 15 años de experiencia en el mercado, TechCorp Solutions ha sido fundamental en el desarrollo de nuestras plataformas más innovadoras, proporcionando tecnología de vanguardia que nos permite ofrecer servicios GPS de clase mundial.

      Su equipo de ingenieros especializados trabaja constantemente en la mejora y actualización de nuestros sistemas, garantizando que nuestros clientes siempre tengan acceso a la tecnología más avanzada del mercado.`,
      contact: {
        website: 'www.techcorp-solutions.com',
        phone: '+1 (555) 123-4567',
        email: 'info@techcorp-solutions.com'
      }
    },
    'partner-2': {
      name: 'Global Systems',
      image: 'https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: `Global Systems es nuestro socio internacional especializado en hardware GPS y componentes electrónicos de alta calidad.

      Servicios que ofrece:
      • Fabricación de dispositivos GPS de última generación
      • Componentes electrónicos especializados
      • Sistemas de comunicación satelital
      • Hardware resistente para condiciones extremas
      • Certificaciones internacionales de calidad
      • Garantía extendida en todos los productos

      Como uno de los fabricantes más reconocidos a nivel mundial, Global Systems nos proporciona los componentes de hardware más confiables y duraderos del mercado. Su compromiso con la calidad y la innovación nos permite ofrecer dispositivos GPS que superan las expectativas de nuestros clientes.

      Todos los dispositivos que instalamos cuentan con la garantía y respaldo de Global Systems, asegurando un funcionamiento óptimo durante años.`,
      contact: {
        website: 'www.globalsystems.com',
        phone: '+1 (555) 234-5678',
        email: 'contact@globalsystems.com'
      }
    },
    'partner-3': {
      name: 'Innovation Labs',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: `Innovation Labs es nuestro centro de investigación y desarrollo, enfocado en crear las próximas generaciones de tecnología GPS.

      Servicios que ofrece:
      • Investigación y desarrollo de nuevas tecnologías
      • Prototipos de dispositivos GPS innovadores
      • Análisis de tendencias tecnológicas
      • Desarrollo de algoritmos de optimización
      • Pruebas de campo y validación técnica
      • Consultoría en innovación tecnológica

      Innovation Labs trabaja incansablemente en el desarrollo de tecnologías futuras que revolucionarán la industria del rastreo GPS. Su equipo de científicos e ingenieros está constantemente explorando nuevas posibilidades y mejoras.

      Gracias a su trabajo, podemos anticipar las necesidades del mercado y ofrecer soluciones que van un paso adelante de la competencia, manteniendo a nuestros clientes siempre a la vanguardia tecnológica.`,
      contact: {
        website: 'www.innovation-labs.com',
        phone: '+1 (555) 345-6789',
        email: 'research@innovation-labs.com'
      }
    },
    'partner-4': {
      name: 'Digital Partners',
      image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpg?auto=compress&cs=tinysrgb&w=1200',
      description: `Digital Partners es nuestro socio especializado en marketing digital y experiencia del cliente para el sector GPS.

      Servicios que ofrece:
      • Estrategias de marketing digital especializadas
      • Desarrollo de plataformas web y e-commerce
      • Gestión de redes sociales y contenido
      • Análisis de comportamiento del cliente
      • Campañas publicitarias dirigidas
      • Optimización de experiencia del usuario

      Digital Partners nos ayuda a conectar mejor con nuestros clientes a través de canales digitales innovadores. Su experiencia en marketing tecnológico nos permite comunicar efectivamente los beneficios de nuestros sistemas GPS.

      Su enfoque centrado en el cliente nos ha permitido mejorar significativamente la satisfacción y fidelización de nuestros usuarios, creando experiencias digitales excepcionales que complementan nuestros servicios técnicos.`,
      contact: {
        website: 'www.digital-partners.com',
        phone: '+1 (555) 456-7890',
        email: 'hello@digital-partners.com'
      }
    },
    'partner-5': {
      name: 'Smart Technologies',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: `Smart Technologies es nuestro socio en soluciones de Internet de las Cosas (IoT) y conectividad avanzada para sistemas GPS.

      Servicios que ofrece:
      • Desarrollo de soluciones IoT integradas
      • Conectividad 5G y redes avanzadas
      • Sensores inteligentes y telemetría
      • Plataformas de análisis de datos en tiempo real
      • Automatización de procesos industriales
      • Consultoría en transformación digital

      Smart Technologies nos proporciona la infraestructura de conectividad más avanzada, permitiendo que nuestros sistemas GPS se integren perfectamente con el ecosistema digital de nuestros clientes.

      Su experiencia en IoT nos permite ofrecer soluciones que van más allá del simple rastreo, proporcionando insights valiosos y automatización inteligente que optimiza las operaciones de nuestros clientes.`,
      contact: {
        website: 'www.smart-technologies.com',
        phone: '+1 (555) 567-8901',
        email: 'info@smart-technologies.com'
      }
    },
    'partner-6': {
      name: 'Future Systems',
      image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpg?auto=compress&cs=tinysrgb&w=1200',
      description: `Future Systems es nuestro socio visionario especializado en tecnologías emergentes y soluciones del futuro para GPS.

      Servicios que ofrece:
      • Desarrollo de tecnologías de realidad aumentada
      • Integración con vehículos autónomos
      • Sistemas de navegación por inteligencia artificial
      • Blockchain para seguridad de datos
      • Computación cuántica aplicada
      • Consultoría en tecnologías disruptivas

      Future Systems nos mantiene a la vanguardia de las tecnologías emergentes, asegurando que nuestros sistemas GPS estén preparados para el futuro del transporte y la movilidad.

      Su visión futurista y capacidad de innovación nos permite anticipar las necesidades del mañana, desarrollando soluciones que no solo resuelven los problemas actuales, sino que preparan a nuestros clientes para los desafíos futuros.`,
      contact: {
        website: 'www.future-systems.com',
        phone: '+1 (555) 678-9012',
        email: 'future@future-systems.com'
      }
    }
  };

  const partner = partnerData[partnerId || ''];

  if (!partner) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Socio no encontrado</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Volver al inicio</span>
          </button>
        </div>
      </div>

      {/* Imagen principal */}
      <div className="relative h-64 lg:h-96">
        <img
          src={partner.image}
          alt={partner.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-3xl lg:text-5xl font-bold text-white text-center">
            {partner.name}
          </h1>
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
          <div className="prose prose-lg max-w-none mb-8">
            {partner.description.split('\n').map((paragraph: string, index: number) => (
              <p key={index} className="text-gray-700 leading-relaxed mb-4 whitespace-pre-line">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Información de contacto */}
          <div className="border-t border-gray-200 pt-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center space-x-3">
                <Globe className="h-6 w-6 text-green-600" />
                <div>
                  <p className="font-semibold text-gray-900">Sitio Web</p>
                  <p className="text-gray-600">{partner.contact.website}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-6 w-6 text-green-600" />
                <div>
                  <p className="font-semibold text-gray-900">Teléfono</p>
                  <p className="text-gray-600">{partner.contact.phone}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-6 w-6 text-green-600" />
                <div>
                  <p className="font-semibold text-gray-900">Email</p>
                  <p className="text-gray-600">{partner.contact.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerDetail;