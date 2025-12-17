import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Download, Copy, ArrowRight } from 'lucide-react';
import { Button, Card } from '../components/ui';
import { delay } from '../lib/utils';

export default function Success() {
  const { orderId } = useParams();
  const [revealing, setRevealing] = useState(true);

  useEffect(() => {
    delay(1500).then(() => setRevealing(false));
  }, []);

  const licenseKey = "MASTUP-PRO-2024-XLD-77";

  return (
    <div className="max-w-2xl mx-auto py-16 text-center animate-fade-in">
        <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 12 }}
            className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-emerald-500/30"
        >
            <CheckCircle size={40} className="text-white" />
        </motion.div>

        <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-emerald-400">Оплата прошла успешно!</h1>
        <p className="text-slate-400 mb-10 text-lg">Спасибо за покупку. Ваши цифровые материалы готовы.</p>

        <Card className="p-8 bg-slate-900/60 border-emerald-500/20 mb-8 text-left">
            {revealing ? (
                <div className="space-y-4 animate-pulse">
                    <div className="h-4 bg-slate-800 rounded w-1/3 mb-6"></div>
                    <div className="h-12 bg-slate-800 rounded w-full"></div>
                </div>
            ) : (
                <div className="space-y-6">
                    <div>
                        <label className="text-sm font-medium text-slate-400 uppercase tracking-wider">Ключ лицензии (если требуется)</label>
                        <div className="mt-2 flex gap-2">
                            <code className="flex-1 block p-4 bg-black/40 rounded-lg font-mono text-emerald-400 text-lg border border-emerald-500/20 tracking-widest">
                                {licenseKey}
                            </code>
                            <Button variant="secondary" className="h-auto" onClick={() => navigator.clipboard.writeText(licenseKey)}>
                                <Copy size={18} />
                            </Button>
                        </div>
                    </div>

                    <div>
                         <Button className="w-full h-14 text-lg gap-2" variant="primary">
                            <Download size={20} /> Скачать файлы (.zip)
                         </Button>
                         <p className="text-xs text-slate-500 mt-2 text-center">Ссылка активна 24 часа. Копия отправлена на почту.</p>
                    </div>
                </div>
            )}
        </Card>

        <div className="flex justify-center">
            <Link to="/">
                <Button variant="ghost" className="gap-2">
                    В магазин <ArrowRight size={16} />
                </Button>
            </Link>
        </div>
    </div>
  );
}