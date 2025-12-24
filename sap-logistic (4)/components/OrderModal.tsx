import React, { FormEvent, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Loader2 } from 'lucide-react';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedMaterial: string;
}

const OrderModal: React.FC<OrderModalProps> = ({ isOpen, onClose, selectedMaterial }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Функция для кодирования данных в формат form-urlencoded (требование Netlify)
  const encode = (data: { [key: string]: string }) => {
    return Object.keys(data)
      .map(key => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
      .join("&");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    // Преобразуем FormData в объект для удобства
    const data: { [key: string]: string } = {};
    formData.forEach((value, key) => {
        data[key] = value.toString();
    });

    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({
          "form-name": "order_form", // Должно совпадать с именем в index.html и в теге form ниже
          ...data
        })
      });

      alert('Спасибо! Ваша заявка успешно отправлена. Менеджер свяжется с вами в ближайшее время.');
      onClose();
      form.reset();

    } catch (error) {
      console.error('Error sending form:', error);
      alert('Произошла ошибка при отправке. Пожалуйста, позвоните нам.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 h-full pointer-events-none">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg z-10 pointer-events-auto"
          >
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
              {/* Header */}
              <div className="bg-slate-900 p-6 flex justify-between items-center flex-shrink-0">
                <div>
                  <h3 className="text-xl font-bold text-white">Оформление заказа</h3>
                  {selectedMaterial && (
                    <p className="text-orange-400 text-sm mt-1">
                      {selectedMaterial === 'Коммерческое предложение' ? 'Запрос КП' : `Материал: ${selectedMaterial}`}
                    </p>
                  )}
                </div>
                <button 
                  onClick={onClose}
                  className="text-slate-400 hover:text-white transition-colors p-1"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Form Content */}
              <div className="overflow-y-auto">
                <form 
                  className="p-6 space-y-4" 
                  onSubmit={handleSubmit}
                  name="order_form"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                >
                  {/* Скрытое поле с именем формы для Netlify */}
                  <input type="hidden" name="form-name" value="order_form" />
                  
                  {/* Поле-ловушка для ботов (honeypot), скрыто через CSS */}
                  <div className="hidden">
                    <label>
                      Don’t fill this out if you’re human: <input name="bot-field" />
                    </label>
                  </div>

                  <input type="hidden" name="material" value={selectedMaterial} />

                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Ваше имя</label>
                    <input
                      required
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Иван Иванович"
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Телефон</label>
                    <input
                      required
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+7 (999) 000-00-00"
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input
                      required
                      type="email"
                      id="email"
                      name="email"
                      placeholder="example@mail.ru"
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-slate-700 mb-1">
                      {selectedMaterial === 'Коммерческое предложение' ? 'Комментарий / Реквизиты' : 'Адрес доставки'}
                    </label>
                    <textarea
                      required={selectedMaterial !== 'Коммерческое предложение'}
                      id="address"
                      name="address"
                      rows={3}
                      disabled={isSubmitting}
                      placeholder={selectedMaterial === 'Коммерческое предложение' ? 'Укажите детали вашего запроса' : 'г. Москва, ул. Ленина, д. 1'}
                      className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all resize-none disabled:opacity-50"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg shadow-lg hover:shadow-orange-500/30 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="animate-spin" size={18} />
                        Отправка...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        {selectedMaterial === 'Коммерческое предложение' ? 'Запросить КП' : 'Отправить заявку'}
                      </>
                    )}
                  </button>
                  
                  <p className="text-xs text-center text-slate-400 mt-4">
                    Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
                  </p>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default OrderModal;