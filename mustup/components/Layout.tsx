import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Share2, Box, SquareActivity } from 'lucide-react';
import { Button, Badge } from './ui';
import { cn } from '../lib/utils';
import { useReferral } from '../lib/hooks';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();
  const refCode = useReferral();

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col relative text-zinc-200 selection:bg-orange-500/30">
      
      {/* Technical Background */}
      <div className="fixed inset-0 z-[-1] bg-background bg-grid pointer-events-none" />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-zinc-100 flex items-center justify-center group-hover:bg-orange-500 transition-colors rounded-sm">
                <SquareActivity size={20} className="text-black" />
              </div>
              <span className="text-xl font-bold tracking-tighter text-white">
                MUSTUP
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className={cn("text-xs uppercase tracking-widest font-semibold transition-colors hover:text-orange-500", location.pathname === '/' ? "text-white" : "text-zinc-500")}>
                Магазин
              </Link>
              {location.pathname === '/' && (
                  <button onClick={() => handleScrollTo('faq')} className="text-xs uppercase tracking-widest font-semibold text-zinc-500 transition-colors hover:text-orange-500">
                    FAQ
                  </button>
              )}
              
              {refCode && (
                <Badge variant="success" className="animate-fade-in flex items-center gap-1">
                  <Share2 size={10} />
                  Код: {refCode}
                </Badge>
              )}
              
              <Button size="sm" variant="ghost" className="relative hover:text-orange-500">
                <ShoppingBag size={20} />
                <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-orange-500 rounded-full" />
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-zinc-400 hover:text-white p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-zinc-950 border-b border-zinc-800 absolute w-full px-4 py-4 space-y-4">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="block text-zinc-300 hover:text-orange-500 font-medium uppercase tracking-widest text-sm">Магазин</Link>
            <button onClick={() => handleScrollTo('faq')} className="block text-zinc-300 hover:text-orange-500 font-medium text-left w-full uppercase tracking-widest text-sm">FAQ</button>
            {refCode && (
              <div className="text-emerald-400 text-sm flex items-center gap-2">
                <Share2 size={14} /> Код: {refCode}
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Content */}
      <main className="flex-grow pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-zinc-950 mt-20">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <SquareActivity size={24} className="text-zinc-500" />
                <span className="text-white font-bold text-xl tracking-tighter">MUSTUP</span>
              </div>
              <p className="text-xs text-zinc-500 max-w-xs uppercase tracking-wide leading-relaxed">
                Инструменты контроля.<br/>
                Без лишнего.<br/>
                Только результат.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-12 text-sm text-zinc-500">
              <div className="flex flex-col gap-3">
                <span className="text-white font-bold uppercase tracking-wider text-xs">Разделы</span>
                <Link to="/" className="hover:text-orange-500 transition-colors">Каталог</Link>
                <a href="#faq" className="hover:text-orange-500 transition-colors">Вопросы</a>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-white font-bold uppercase tracking-wider text-xs">Правовая информация</span>
                <a href="#" className="hover:text-orange-500 transition-colors">Оферта</a>
                <a href="#" className="hover:text-orange-500 transition-colors">Конфиденциальность</a>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-zinc-900 flex justify-between items-center text-xs text-zinc-600">
            <span>© 2024 MustUp Inc.</span>
            {/* Visible Partner Link */}
            <Link to="/partner" className="text-zinc-600 hover:text-orange-500 transition-colors flex items-center gap-1 uppercase tracking-wider font-semibold">
                Партнёрский вход
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};