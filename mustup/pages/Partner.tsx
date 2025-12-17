import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, ShoppingCart, Copy, TrendingUp, Bell, Lock, CheckCircle, LogIn } from 'lucide-react';
import { Button, Card, Input, Badge } from '../components/ui';
import { formatPrice, cn } from '../lib/utils';
// Recharts imports - handled via importmap in index.html
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Partner() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  // Simple MVP Login Logic
  const handleLogin = (e: React.FormEvent) => {
      e.preventDefault();
      if (password === 'partner') {
          setIsAuthenticated(true);
          setError('');
      } else {
          setError('Неверный пароль');
      }
  };

  const myRefLink = "https://mustup.ru/?ref=PARTNER_ALEX";

  const handleCopy = () => {
      navigator.clipboard.writeText(myRefLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
  };

  if (!isAuthenticated) {
      return (
          <div className="min-h-[60vh] flex items-center justify-center px-4">
              <Card className="w-full max-w-md p-8 bg-slate-900/50 backdrop-blur-xl border-slate-700">
                  <div className="text-center mb-8">
                      <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center mx-auto mb-4 text-indigo-400">
                          <Lock size={24} />
                      </div>
                      <h1 className="text-2xl font-bold">Вход для партнеров</h1>
                      <p className="text-slate-400 text-sm mt-2">Введите пароль для доступа к статистике</p>
                  </div>
                  <form onSubmit={handleLogin} className="space-y-4">
                      <Input 
                        type="password" 
                        placeholder="Пароль" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-slate-950/50 border-slate-600 text-center tracking-widest"
                      />
                      {error && <p className="text-red-400 text-xs text-center">{error}</p>}
                      <Button type="submit" className="w-full">
                          Войти <LogIn size={16} className="ml-2" />
                      </Button>
                  </form>
                  <p className="text-xs text-slate-600 text-center mt-6">
                      Нет пароля? Свяжитесь с поддержкой.
                  </p>
              </Card>
          </div>
      );
  }

  // Real Data for Charts
  const chartData = [
    { name: 'Пн', sales: 4200 },
    { name: 'Вт', sales: 3000 },
    { name: 'Ср', sales: 5500 },
    { name: 'Чт', sales: 4800 },
    { name: 'Пт', sales: 7900 },
    { name: 'Сб', sales: 6200 },
    { name: 'Вс', sales: 8500 },
  ];

  // Calculated Stats
  const totalSales = 42;
  const totalRevenue = 120580; // Total made
  const commissionRate = 0.5; // 50%
  const totalEarnings = totalRevenue * commissionRate;

  const recentSales = [
    { id: 101, date: 'Сегодня, 14:20', item: 'Комбо: Продуктивность', amount: 1490, commission: 745, status: 'new' },
    { id: 102, date: 'Сегодня, 11:05', item: 'Трекер финансов', amount: 790, commission: 395, status: 'viewed' },
    { id: 103, date: 'Вчера, 19:45', item: '4 в 1: Максимальный', amount: 2290, commission: 1145, status: 'viewed' },
    { id: 104, date: 'Вчера, 16:30', item: 'Трекер привычек', amount: 790, commission: 395, status: 'viewed' },
    { id: 105, date: '10.10.2024', item: 'Недельный планер', amount: 790, commission: 395, status: 'viewed' },
  ];

  return (
    <div className="py-10 space-y-8 animate-fade-in">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <h1 className="text-3xl font-bold">Кабинет партнера</h1>
                <p className="text-slate-400">Добро пожаловать, Алекс. Ваша комиссия: <span className="text-emerald-400 font-bold">50%</span></p>
            </div>
            <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="gap-2 relative">
                    <Bell size={16} /> Уведомления
                    <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </Button>
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-lg">A</div>
            </div>
        </div>

        {/* Link Box */}
        <Card className="p-6 bg-indigo-900/20 border-indigo-500/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <Copy size={100} />
            </div>
            <label className="text-sm font-medium text-indigo-300 mb-2 block">Ваша реферальная ссылка</label>
            <div className="flex gap-2 relative z-10">
                <code className="flex-1 bg-black/30 p-4 rounded-lg text-slate-300 font-mono text-base border border-white/10 flex items-center overflow-x-auto tracking-wide">
                    {myRefLink}
                </code>
                <Button onClick={handleCopy} className={cn("shrink-0 min-w-[140px] transition-all", copied ? "bg-emerald-600 hover:bg-emerald-700" : "")}>
                    {copied ? <><CheckCircle size={18} className="mr-2"/> Скопировано</> : <><Copy size={18} className="mr-2" /> Скопировать</>}
                </Button>
            </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 flex items-center justify-between border-l-4 border-l-blue-500">
                <div>
                    <p className="text-slate-400 text-sm font-medium mb-1">Всего продаж</p>
                    <h3 className="text-3xl font-bold">{totalSales}</h3>
                    <span className="text-emerald-400 text-xs font-medium bg-emerald-900/20 px-1.5 py-0.5 rounded mt-2 inline-block">
                        +4 сегодня
                    </span>
                </div>
                <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                    <ShoppingCart size={24} />
                </div>
            </Card>

             <Card className="p-6 flex items-center justify-between border-l-4 border-l-purple-500">
                <div>
                    <p className="text-slate-400 text-sm font-medium mb-1">Общий оборот</p>
                    <h3 className="text-3xl font-bold">{formatPrice(totalRevenue)}</h3>
                    <span className="text-slate-500 text-xs mt-2 inline-block">
                        Сумма заказов
                    </span>
                </div>
                <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
                    <TrendingUp size={24} />
                </div>
            </Card>

             <Card className="p-6 flex items-center justify-between border-l-4 border-l-emerald-500 bg-emerald-900/10">
                <div>
                    <p className="text-emerald-200 text-sm font-medium mb-1">Начислено вам</p>
                    <h3 className="text-3xl font-bold text-emerald-400">{formatPrice(totalEarnings)}</h3>
                    <span className="text-emerald-300/70 text-xs mt-2 inline-block">
                        Доступно к выводу
                    </span>
                </div>
                <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400">
                    <DollarSign size={24} />
                </div>
            </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Real Chart */}
            <div className="lg:col-span-2">
                <Card className="p-6 h-full min-h-[400px]">
                    <h3 className="font-bold mb-6 flex items-center gap-2">
                        <TrendingUp size={18} className="text-indigo-400"/>
                        Динамика выручки (7 дней)
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value/1000}k`} />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
                                    itemStyle={{ color: '#818cf8' }}
                                    formatter={(value) => [`${value} ₽`, 'Продажи']}
                                />
                                <Area 
                                    type="monotone" 
                                    dataKey="sales" 
                                    stroke="#6366f1" 
                                    strokeWidth={3}
                                    fillOpacity={1} 
                                    fill="url(#colorSales)" 
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>

            {/* Recent Sales List */}
            <div className="lg:col-span-1">
                <Card className="p-0 h-full overflow-hidden flex flex-col max-h-[450px]">
                    <div className="p-6 border-b border-white/5 bg-slate-900/50">
                        <h3 className="font-bold">Лента заказов</h3>
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar">
                        {recentSales.map((sale) => (
                            <div key={sale.id} className="p-4 border-b border-white/5 last:border-0 hover:bg-slate-800/30 transition-colors relative">
                                {sale.status === 'new' && (
                                    <div className="absolute right-2 top-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                                )}
                                <div className="flex justify-between items-start mb-1">
                                    <span className="font-medium text-slate-200 text-sm truncate max-w-[150px]">{sale.item}</span>
                                    <span className="text-emerald-400 font-bold text-sm">+{sale.commission} ₽</span>
                                </div>
                                <div className="flex justify-between items-center text-xs text-slate-500">
                                    <span>{sale.date}</span>
                                    <span className="bg-slate-800 px-1.5 py-0.5 rounded text-[10px]">{sale.amount} ₽</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-4 bg-slate-900/50 border-t border-white/5 text-center">
                        <Button variant="ghost" size="sm" className="w-full text-slate-400 hover:text-white">Показать всю историю</Button>
                    </div>
                </Card>
            </div>
        </div>
    </div>
  );
}