import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FaqItem } from '../types';

const faqData: FaqItem[] = [
  {
    question: "Какой минимальный объем заказа?",
    answer: "Мы доставляем материалы от 3 кубических метров. Для небольших заказов условия доставки оговариваются индивидуально."
  },
  {
    question: "Как быстро вы можете доставить материал?",
    answer: "Стандартная доставка осуществляется в день заказа или на следующий день. У нас работает круглосуточная диспетчерская служба."
  },
  {
    question: "Работаете ли вы с НДС?",
    answer: "Да, мы работаем как с физическими, так и с юридическими лицами. Предоставляем полный пакет документов, включая счета-фактуры с НДС."
  },
  {
    question: "В какие районы осуществляется доставка?",
    answer: "Мы доставляем нерудные материалы по всей Москве и Московской области. У нас есть пропуски в центр (ТТК, СК)."
  },
  {
    question: "Можно ли оплатить при получении?",
    answer: "Да, возможна оплата наличными водителю при выгрузке, а также безналичный расчет с предоплатой."
  }
];

const Faq: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
            Частые вопросы
          </h2>
          <p className="text-slate-600">
            Ответы на популярные вопросы о нашей работе и материалах.
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="text-lg font-semibold text-slate-800 pr-4">{item.question}</span>
                <span className={`text-orange-500 transform transition-transform duration-300 ${activeIndex === index ? 'rotate-180' : ''}`}>
                   {activeIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
