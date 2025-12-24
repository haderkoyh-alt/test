import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className} 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const TelegramIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className} 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M21.64 3.03C21.64 3.03 23.6 2.37 23.49 4.39C23.46 4.96 23.11 7.15 22.68 10.37L21.23 19.89C21.23 19.89 21.12 20.98 20.25 21.23C19.38 21.48 18.06 20.6 17.76 20.35L13.84 17.27L11.96 19.16C11.96 19.16 11.29 19.83 10.68 19.83C10.07 19.83 10.21 19.26 10.21 19.26L10.47 15.35L17.58 8.65C17.58 8.65 18.08 8.09 17.58 7.76C17.08 7.42 16.36 7.89 16.36 7.89L7.96 13.56L4.31 12.39C4.31 12.39 3.2 12.03 3.23 11.14C3.26 10.25 4.65 9.72 4.65 9.72L20.19 3.53C20.19 3.53 21.64 2.87 21.64 3.03Z" />
  </svg>
);

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'О компании', href: '#about' },
    { name: 'Каталог', href: '#catalog' },
    { name: 'Преимущества', href: '#features' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="bg-orange-500 p-2 rounded-lg group-hover:bg-orange-600 transition-colors">
              <Truck className="text-white w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className={`font-extrabold text-xl tracking-tight leading-none ${isScrolled ? 'text-slate-900' : 'text-slate-800'}`}>
                САП ЛОГИСТИК
              </span>
              <span className="text-xs text-slate-500 font-medium tracking-wider">НЕРУДНЫЕ МАТЕРИАЛЫ</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Contact Info (Desktop) */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-3 border-r border-slate-300 pr-6 mr-1">
              <a 
                href="https://wa.me/+79854522002" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-[#25D366] transition-colors transform hover:scale-110"
                title="Написать в WhatsApp"
              >
                <WhatsAppIcon className="w-6 h-6" />
              </a>
              <a 
                href="https://t.me/+79854522002" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-[#0088cc] transition-colors transform hover:scale-110"
                title="Написать в Telegram"
              >
                <TelegramIcon className="w-6 h-6" />
              </a>
            </div>

            <a href="mailto:s5027339907@mail.ru" className="flex items-center gap-2 text-slate-600 hover:text-orange-500 transition-colors group">
              <Mail className="w-4 h-4" />
              <span className="text-sm font-semibold">s5027339907@mail.ru</span>
            </a>
            <a href="tel:+79854522002" className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-bold">+7 985 452 20 02</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-800 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-lg font-medium text-slate-800 hover:text-orange-500"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-slate-100 space-y-4">
                 <div className="flex gap-4 pb-2">
                    <a 
                      href="https://wa.me/+79854522002" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#25D366]/10 text-[#25D366] rounded-lg font-bold"
                    >
                      <WhatsAppIcon className="w-5 h-5" />
                      WhatsApp
                    </a>
                    <a 
                      href="https://t.me/+79854522002" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#0088cc]/10 text-[#0088cc] rounded-lg font-bold"
                    >
                      <TelegramIcon className="w-5 h-5" />
                      Telegram
                    </a>
                 </div>

                 <a href="tel:+79854522002" className="flex items-center gap-3 text-slate-800">
                    <div className="bg-orange-100 p-2 rounded-full text-orange-600">
                        <Phone size={18} />
                    </div>
                    <span className="font-bold">+7 985 452 20 02</span>
                 </a>
                 <a href="mailto:s5027339907@mail.ru" className="flex items-center gap-3 text-slate-800">
                    <div className="bg-orange-100 p-2 rounded-full text-orange-600">
                        <Mail size={18} />
                    </div>
                    <span className="font-medium">s5027339907@mail.ru</span>
                 </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;