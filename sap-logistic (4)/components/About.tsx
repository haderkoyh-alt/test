import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface AboutProps {
  onOrderClick: () => void;
}

const About: React.FC<AboutProps> = ({ onOrderClick }) => {
  const points = [
    "Собственный автопарк спецтехники",
    "Работаем с крупными застройщиками и частными лицами",
    "Строгое соблюдение сроков поставки",
    "Вся продукция сертифицирована"
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-orange-100 rounded-full -z-10" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-slate-100 rounded-full -z-10" />
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop"
              alt="Construction trucks"
              className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
            />
            <div className="absolute bottom-8 right-8 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block">
               <p className="text-4xl font-bold text-orange-600 mb-1">5+</p>
               <p className="text-slate-600 font-medium">Лет успешной работы на рынке Москвы и МО</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
              О компании <span className="text-orange-600">САП ЛОГИСТИК</span>
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Мы специализируемся на оперативной доставке качественных нерудных материалов для строительства дорог, жилых комплексов и частных объектов. 
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Наша миссия — обеспечить вашу стройку необходимыми материалами точно в срок, исключая простои. Мы ценим время наших клиентов и предлагаем гибкие условия сотрудничества.
            </p>
            
            <ul className="space-y-4 mb-10">
              {points.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-orange-500 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">{point}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={onOrderClick}
              className="inline-block px-8 py-3 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Запросить коммерческое предложение
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;