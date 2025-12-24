import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Clock, Truck, MapPin, Calculator, Headphones } from 'lucide-react';
import { Feature } from '../types';

const features: Feature[] = [
  {
    title: 'Точный вес',
    description: 'Гарантируем отгрузку строго по весам. Никакого недовеса.',
    icon: Calculator,
  },
  {
    title: 'Срочная доставка',
    description: 'Подача машины в день заказа. Работаем 24/7 без выходных.',
    icon: Clock,
  },
  {
    title: 'Собственный автопарк',
    description: 'Самосвалы различной грузоподъемности (от 10 до 40 тонн).',
    icon: Truck,
  },
];

const whyUs: Feature[] = [
  {
    title: 'Широкая география',
    description: 'Доставляем по всей Москве и Московской области, включая центр.',
    icon: MapPin,
  },
  {
    title: 'Контроль качества',
    description: 'Вся продукция имеет паспорта качества и сертификаты соответствия.',
    icon: ShieldCheck,
  },
  {
    title: 'Персональный менеджер',
    description: 'Сопровождение сделки от звонка до выгрузки на объекте.',
    icon: Headphones,
  },
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Преимущества */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
              Преимущества работы с нами
            </h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:border-orange-200 transition-colors group"
              >
                <div className="w-14 h-14 bg-white rounded-xl shadow-md flex items-center justify-center text-orange-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Почему выбирают нас */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-16 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />

            <div className="relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                    Почему выбирают <span className="text-orange-500">САП ЛОГИСТИК</span>?
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Мы строим долгосрочные отношения с клиентами, основываясь на честности и профессионализме.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {whyUs.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="text-center"
                    >
                        <div className="mx-auto w-16 h-16 bg-white/5 rounded-full flex items-center justify-center text-orange-500 mb-6 backdrop-blur-sm border border-white/10">
                            <item.icon size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            {item.description}
                        </p>
                    </motion.div>
                    ))}
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Features;
