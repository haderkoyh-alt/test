import React from 'react';
import { motion } from 'framer-motion';
import { Material } from '../types';
import { ShoppingCart } from 'lucide-react';

const materials: Material[] = [
  {
    id: 'sand',
    name: 'Песок',
    subTypes: ['Карьерный', 'Сеяный', 'Мытый'],
    description: 'Универсальный материал для строительных работ. Подходит для бетона, штукатурки и дорожных оснований.',
    imageUrl: 'https://picsum.photos/seed/sand_pile/600/400',
  },
  {
    id: 'stone',
    name: 'Щебень',
    subTypes: ['Известняковый', 'Гравийный', 'Гранитный', 'Вторичный'],
    description: 'Незаменим для фундаментов, дорожных покрытий и производства бетона.',
    imageUrl: 'https://picsum.photos/seed/crushed_stones/600/400',
  },
  {
    id: 'pgs-shps',
    name: 'ПГС / ЩПС',
    subTypes: ['Песчано-гравийная смесь', 'Щебеночно-песчаная смесь'],
    description: 'Используется для выравнивания площадок, дорожного строительства и создания оснований.',
    imageUrl: 'https://picsum.photos/seed/gravel_mix/600/400',
  },
  {
    id: 'soil',
    name: 'Вывоз грунта',
    description: 'Оперативный вывоз и утилизация грунта со строительных площадок. Предоставляем талоны.',
    imageUrl: 'https://picsum.photos/seed/excavator_soil/600/400',
  },
  {
    id: 'brick',
    name: 'Кирпичный бой',
    description: 'Вторичный материал для временных дорог, дренажа и обратной засыпки.',
    imageUrl: 'https://picsum.photos/seed/brick_rubble/600/400',
  },
  {
    id: 'granite-dust',
    name: 'Гранитный отсев',
    description: 'Мелкая фракция гранита. Применяется в производстве плитки, ЖБИ и ландшафтном дизайне.',
    imageUrl: 'https://picsum.photos/seed/granite_dust/600/400',
  },
];

interface CatalogProps {
  onOrderClick: (materialName: string) => void;
}

const Catalog: React.FC<CatalogProps> = ({ onOrderClick }) => {
  return (
    <section id="catalog" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
            Каталог материалов
          </h2>
          <p className="text-lg text-slate-600">
            Поставляем только качественные материалы, соответствующие ГОСТ.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {materials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col h-full group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
              </div>
              
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{item.name}</h3>
                
                {item.subTypes && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.subTypes.map((sub) => (
                      <span key={sub} className="text-xs font-semibold px-2 py-1 bg-slate-100 text-slate-600 rounded">
                        {sub}
                      </span>
                    ))}
                  </div>
                )}

                <p className="text-slate-600 text-sm mb-6 flex-grow leading-relaxed">
                  {item.description}
                </p>

                <button
                  onClick={() => onOrderClick(item.name)}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-colors cursor-pointer"
                >
                  <ShoppingCart size={18} />
                  Заказать
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Catalog;