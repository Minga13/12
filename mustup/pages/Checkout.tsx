import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { Button, Input, Card } from '../components/ui';
import { formatPrice, delay } from '../lib/utils';
import { CreditCard, Lock, Mail } from 'lucide-react';

export default function Checkout() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Using static price for demo visualization as specific product binding 
  // requires distinct order lookup in a real backend.
  const [orderAmount] = useState(790); 

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
        await delay(1500); // Simulate processing
        
        if (orderId) {
             try {
                await api.confirmPayment(orderId);
             } catch (err) {
                 console.warn("Payment API failed, proceeding as demo success");
             }
        }
        
        navigate(`/success/${orderId}`);
    } catch (error) {
        console.error("Payment failed", error);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto py-10 sm:py-20 animate-fade-in">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Оформление заказа</h1>
            <p className="text-slate-400">Заполните данные для получения файлов.</p>
        </div>

        <Card className="p-6 md:p-8 bg-slate-900/80 backdrop-blur-xl border-slate-700">
            <div className="flex justify-between items-center pb-6 border-b border-white/10 mb-6">
                <span className="text-slate-400">К оплате</span>
                <span className="text-3xl font-bold text-white">{formatPrice(orderAmount)}</span>
            </div>

            <form onSubmit={handlePayment} className="space-y-6">
                
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Ваш Email</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-2.5 h-5 w-5 text-slate-500" />
                        <Input 
                            type="email" 
                            required 
                            placeholder="mail@example.com" 
                            className="pl-10 h-12 bg-slate-950/50 border-slate-700 focus:border-indigo-500"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <p className="text-xs text-slate-500">Сюда придет чек и ссылка на скачивание.</p>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Банковская карта (Тест)</label>
                    <div className="relative">
                        <CreditCard className="absolute left-3 top-2.5 h-5 w-5 text-slate-500" />
                        <Input 
                            readOnly
                            value="4242 4242 4242 4242" 
                            className="pl-10 h-12 bg-slate-950/30 border-slate-800 text-slate-400 cursor-not-allowed"
                        />
                    </div>
                </div>

                <Button 
                    type="submit" 
                    className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500"
                    isLoading={loading}
                >
                    Оплатить {formatPrice(orderAmount)}
                </Button>

                <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                    <Lock size={12} />
                    Безопасная оплата. Данные защищены.
                </div>
            </form>
        </Card>
    </div>
  );
}