import React from 'react';
import { Truck, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-orange-600 p-2 rounded-lg">
                <Truck className="text-white w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">САП ЛОГИСТИК</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Надежный поставщик нерудных материалов в Москве и Московской области. Качество, скорость, честный объем.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-bold mb-6">Навигация</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#about" className="hover:text-orange-500 transition-colors">О компании</a></li>
              <li><a href="#catalog" className="hover:text-orange-500 transition-colors">Каталог</a></li>
              <li><a href="#features" className="hover:text-orange-500 transition-colors">Преимущества</a></li>
              <li><a href="#faq" className="hover:text-orange-500 transition-colors">Вопросы и ответы</a></li>
            </ul>
          </div>

          {/* Materials */}
          <div>
            <h4 className="text-white font-bold mb-6">Материалы</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#catalog" className="hover:text-orange-500 transition-colors">Песок строительный</a></li>
              <li><a href="#catalog" className="hover:text-orange-500 transition-colors">Щебень всех фракций</a></li>
              <li><a href="#catalog" className="hover:text-orange-500 transition-colors">Бетон и растворы</a></li>
              <li><a href="#catalog" className="hover:text-orange-500 transition-colors">Вывоз грунта</a></li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-white font-bold mb-6">Контакты</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-orange-500 mt-0.5" />
                <a href="tel:+79854522002" className="hover:text-white transition-colors text-lg font-semibold text-white">
                  +7 985 452 20 02
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-orange-500 mt-0.5" />
                <a href="mailto:s5027339907@mail.ru" className="hover:text-white transition-colors">
                  s5027339907@mail.ru
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-500 mt-0.5" />
                <span>Москва и Московская область</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} САП ЛОГИСТИК. Все права защищены.</p>
          <p className="mt-2 md:mt-0">Политика конфиденциальности</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
