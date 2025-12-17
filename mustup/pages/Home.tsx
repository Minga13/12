import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Zap, ChevronDown, Check, Crown, TrendingUp, Clock, ShieldCheck, BarChart3 } from 'lucide-react';
import { api } from '../lib/api';
import { Product } from '../lib/types';
import { Card, Badge, Skeleton, Button } from '../components/ui';
import { formatPrice, cn } from '../lib/utils';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.getProducts()
      .then(setProducts)
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const scrollToCatalog = () => {
    const catalog = document.getElementById('catalog');
    if (catalog) catalog.scrollIntoView({ behavior: 'smooth' });
  };

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  // 1. Filter out the All-in-One bundle to show it separately
  const regularProducts = products.filter(p => p.id !== 'combo-all');
  const allInOneBundle = products.find(p => p.id === 'combo-all');

  return (
    <div className="space-y-32 pb-20">
      
      {/* Hero Section */}
      <section className="relative text-center pt-16 md:pt-32">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-6"
        >
          MustUp<span className="text-orange-500">.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-3xl font-light text-zinc-400 max-w-3xl mx-auto leading-tight"
        >
          <span className="text-white font-medium">Порядок. Контроль. Рост.</span><br/>
          Инструменты для тех, кто строит будущее.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center gap-4 pt-10"
        >
          <Button onClick={scrollToCatalog} size="lg" className="h-14 px-10 text-lg rounded-none hover:bg-white hover:text-black transition-all">
              Начать сейчас <ArrowRight className="ml-2" size={20}/>
          </Button>
        </motion.div>
      </section>

      {/* Infographics / Why Us */}
      <section className="border-y border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-800">
            <div className="p-8 text-center group hover:bg-zinc-900 transition-colors">
                <div className="mb-4 inline-flex p-3 rounded-full bg-orange-500/10 text-orange-500 group-hover:scale-110 transition-transform">
                    <TrendingUp size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">+45%</h3>
                <p className="text-zinc-500 uppercase tracking-widest text-xs">Рост продуктивности</p>
            </div>
            <div className="p-8 text-center group hover:bg-zinc-900 transition-colors">
                <div className="mb-4 inline-flex p-3 rounded-full bg-orange-500/10 text-orange-500 group-hover:scale-110 transition-transform">
                    <Clock size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">2.5ч</h3>
                <p className="text-zinc-500 uppercase tracking-widest text-xs">Сэкономлено в день</p>
            </div>
            <div className="p-8 text-center group hover:bg-zinc-900 transition-colors">
                <div className="mb-4 inline-flex p-3 rounded-full bg-orange-500/10 text-orange-500 group-hover:scale-110 transition-transform">
                    <BarChart3 size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">100%</h3>
                <p className="text-zinc-500 uppercase tracking-widest text-xs">Контроль финансов</p>
            </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section id="catalog" className="scroll-mt-24">
        {/* Removed "Catalog of Solutions" header as requested */}
        <div className="text-center mb-16">
             <h2 className="text-2xl md:text-3xl font-light text-zinc-300">
                Выбирайте отдельные инструменты <br/>
                <span className="text-zinc-600">или выгодные комбо-наборы</span>
             </h2>
        </div>

        {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1,2,3,4,5,6].map(i => (
                    <div key={i} className="space-y-3">
                        <Skeleton className="h-64 w-full" />
                        <Skeleton className="h-4 w-2/3" />
                    </div>
                ))}
            </div>
        ) : (
            <motion.div 
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                {regularProducts.slice(0, 6).map(product => (
                    <motion.div key={product.id} variants={item}>
                        <Link to={`/product/${product.id}`} className="group block h-full">
                            <Card className={cn(
                                "h-full flex flex-col bg-zinc-950 border-zinc-800 group-hover:border-orange-500/50 transition-all duration-300"
                            )}>
                                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900 border-b border-zinc-800">
                                    <img 
                                        src={product.imageUrl} 
                                        alt={product.title} 
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 opacity-80 group-hover:opacity-100"
                                    />
                                    {product.category === 'Наборы' && (
                                        <div className="absolute top-2 left-2">
                                            <Badge className="bg-orange-600 text-white border-none rounded-none">Набор</Badge>
                                        </div>
                                    )}
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-lg font-bold text-white uppercase tracking-wide group-hover:text-orange-500 transition-colors">
                                            {product.title}
                                        </h3>
                                    </div>
                                    <p className="text-zinc-500 text-sm line-clamp-2 mb-6 flex-1 font-light">
                                        {product.description}
                                    </p>
                                    <div className="flex items-center justify-between pt-4 border-t border-zinc-900">
                                        <span className="text-xl font-bold text-white">{formatPrice(product.price)}</span>
                                        <span className="text-xs uppercase font-bold text-zinc-500 group-hover:text-white transition-colors flex items-center">
                                            Подробнее <ArrowRight size={14} className="ml-1" />
                                        </span>
                                    </div>
                                </div>
                            </Card>
                        </Link>
                    </motion.div>
                ))}
            </motion.div>
        )}
      </section>

      {/* 7th Item - All in One Bundle (Centered) */}
      {allInOneBundle && (
        <section className="max-w-5xl mx-auto">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative group"
            >
                {/* Decorative border effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-600 to-amber-600 rounded-sm opacity-50 group-hover:opacity-100 transition duration-1000 blur"></div>
                
                <div className="relative bg-zinc-950 border border-zinc-800 rounded-sm overflow-hidden flex flex-col md:flex-row">
                    {/* Photo Side */}
                    <div className="w-full md:w-1/2 relative min-h-[300px] overflow-hidden">
                        <div className="absolute inset-0 bg-orange-900/20 mix-blend-overlay z-10"></div>
                        <img 
                            src={allInOneBundle.imageUrl} 
                            alt={allInOneBundle.title} 
                            className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                        />
                         <div className="absolute bottom-4 left-4 z-20">
                            <Badge variant="hot" className="bg-orange-600 text-white border-none px-3 py-1 text-xs">
                                <Zap size={12} fill="white" className="mr-1 inline-block"/> MAXIMUM
                            </Badge>
                         </div>
                    </div>

                    {/* Content Side */}
                    <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                        <h2 className="text-3xl md:text-4xl font-black uppercase italic text-white mb-2">
                            {allInOneBundle.title}
                        </h2>
                        <p className="text-zinc-400 mb-6">
                            Полный арсенал. Все инструменты в одном пакете для тотального контроля.
                        </p>
                        
                        <div className="space-y-3 mb-8">
                            <div className="flex items-center text-sm text-zinc-300">
                                <Check size={16} className="text-orange-500 mr-2" /> Все трекеры и планеры
                            </div>
                            <div className="flex items-center text-sm text-zinc-300">
                                <Check size={16} className="text-orange-500 mr-2" /> Доступ к обновлениям
                            </div>
                            <div className="flex items-center text-sm text-zinc-300">
                                <Check size={16} className="text-orange-500 mr-2" /> Приоритетная поддержка
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div>
                                <span className="block text-zinc-500 line-through text-sm">
                                    {allInOneBundle.originalPrice && formatPrice(allInOneBundle.originalPrice)}
                                </span>
                                <span className="text-3xl font-bold text-white">
                                    {formatPrice(allInOneBundle.price)}
                                </span>
                            </div>
                            <Link to={`/product/${allInOneBundle.id}`}>
                                <Button variant="primary" size="lg" className="rounded-none px-8">
                                    Забрать всё
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
      )}

      {/* Reviews */}
      <section className="py-10 border-t border-zinc-900">
        <h2 className="text-2xl font-bold mb-12 text-center uppercase tracking-widest text-zinc-500">Отзывы клиентов</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
                { name: 'Александр К.', text: 'Наконец-то нашел нормальный трекер финансов. Без лишних функций, все четко и по делу.', rating: 5, img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop' },
                { name: 'Марина В.', text: 'Комбо "Продуктивность" — это просто находка! Трекер привычек очень красивый.', rating: 5, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
                { name: 'Дмитрий С.', text: 'Купил полный набор. Недельный планер распечатал, повесил на стену. Стильно.', rating: 5, img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop' },
            ].map((review, i) => (
                <Card key={i} className="p-8 bg-zinc-950 border-zinc-800">
                    <div className="flex items-center gap-4 mb-6">
                        <img src={review.img} alt={review.name} className="w-10 h-10 grayscale rounded-full border border-zinc-700" />
                        <div>
                            <div className="font-bold text-white text-sm uppercase">{review.name}</div>
                            <div className="flex gap-1 text-orange-500 text-xs">
                                {[...Array(review.rating)].map((_, j) => <Star key={j} size={10} fill="currentColor" />)}
                            </div>
                        </div>
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed font-light">"{review.text}"</p>
                </Card>
            ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto py-10 scroll-mt-24">
        <h2 className="text-2xl font-bold mb-10 text-center uppercase tracking-widest text-zinc-500">Вопросы</h2>
        <div className="space-y-4">
            <AccordionItem question="Как я получу доступ после оплаты?">
                После успешной оплаты вы мгновенно попадете на страницу с ссылкой на скачивание. Также мы продублируем письмо с файлами на ваш Email.
            </AccordionItem>
            <AccordionItem question="Это подписка или разовая покупка?">
                Это разовая покупка. Вы платите один раз и получаете файлы навсегда. Никаких ежемесячных списаний.
            </AccordionItem>
            <AccordionItem question="Можно ли использовать с телефона?">
                Да! Все наши таблицы и PDF адаптированы для просмотра и редактирования на мобильных устройствах.
            </AccordionItem>
            <AccordionItem question="Можно ли настраивать под себя?">
                Конечно. Таблицы (Excel, Google Sheets) полностью открыты для редактирования. Вы можете менять категории, цвета и формулы.
            </AccordionItem>
        </div>
      </section>

    </div>
  );
}

const AccordionItem = ({ question, children }: { question: string, children: React.ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border border-zinc-800 bg-zinc-900/20">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-5 text-left font-medium hover:bg-zinc-800 transition-colors text-zinc-300"
            >
                {question}
                <ChevronDown className={cn("transition-transform duration-300 text-zinc-500", isOpen && "rotate-180")} />
            </button>
            <div className={cn("grid transition-all duration-300 ease-in-out text-zinc-400 text-sm", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                <div className="overflow-hidden">
                    <div className="p-5 pt-0 leading-relaxed border-t border-zinc-800 mt-0 pt-4 bg-zinc-950/50">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};