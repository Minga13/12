import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { Product } from '../lib/types';
import { useReferral } from '../lib/hooks';
import { Button, Badge, Skeleton, Card } from '../components/ui';
import { formatPrice } from '../lib/utils';
import { Check, ShieldCheck, Download, ArrowLeft } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const refCode = useReferral();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [creatingOrder, setCreatingOrder] = useState(false);

  useEffect(() => {
    if (id) {
      api.getProduct(id)
        .then(setProduct)
        .catch(() => navigate('/'))
        .finally(() => setLoading(false));
    }
  }, [id, navigate]);

  const handleBuy = async () => {
    if (!product) return;
    setCreatingOrder(true);
    try {
        const order = await api.createOrder({
            productId: product.id,
            refCode: refCode || undefined
        });
        const orderId = order?.id || `ord_${Math.random().toString(36).substr(2, 9)}`;
        navigate(`/checkout/${orderId}`);
    } catch (e) {
        console.error("Order creation failed", e);
        navigate(`/checkout/demo_order_${id}`);
    } finally {
        setCreatingOrder(false);
    }
  };

  if (loading) {
      return <div className="max-w-4xl mx-auto py-10"><Skeleton className="h-96 w-full rounded-2xl" /></div>;
  }

  if (!product) return <div>Товар не найден</div>;

  return (
    <div className="max-w-6xl mx-auto py-10 animate-fade-in">
        <button onClick={() => navigate(-1)} className="flex items-center text-slate-400 hover:text-white mb-6 transition-colors">
            <ArrowLeft size={16} className="mr-2"/> Назад в каталог
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Image Section */}
            <div className="space-y-6">
                <Card className="overflow-hidden border-0 bg-transparent shadow-none">
                    <img src={product.imageUrl} alt={product.title} className="w-full rounded-2xl shadow-2xl shadow-indigo-500/10 border border-white/10" />
                </Card>
                <div className="grid grid-cols-3 gap-4">
                    <div className="aspect-video rounded-lg bg-slate-800/50 border border-white/5 hover:border-indigo-500/50 transition-colors"></div>
                    <div className="aspect-video rounded-lg bg-slate-800/50 border border-white/5 hover:border-indigo-500/50 transition-colors"></div>
                    <div className="aspect-video rounded-lg bg-slate-800/50 border border-white/5 hover:border-indigo-500/50 transition-colors"></div>
                </div>
            </div>

            {/* Info Section */}
            <div className="space-y-8">
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <Badge variant="default" className="text-indigo-300 border-indigo-500/30 bg-indigo-500/10 uppercase tracking-widest">{product.category}</Badge>
                        {product.isPopular && <Badge variant="hot">Хит продаж</Badge>}
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">{product.title}</h1>
                    <div className="flex items-baseline gap-4 mb-6">
                        <span className="text-3xl font-bold text-white">{formatPrice(product.price)}</span>
                        {product.originalPrice && (
                            <span className="text-xl text-slate-500 line-through decoration-slate-600">
                                {formatPrice(product.originalPrice)}
                            </span>
                        )}
                        {product.originalPrice && (
                            <span className="text-sm font-medium text-emerald-400 bg-emerald-900/20 px-2 py-1 rounded">
                                Выгода {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                            </span>
                        )}
                    </div>
                    <p className="text-slate-300 text-lg leading-relaxed border-l-2 border-indigo-500/50 pl-4">
                        {product.description}
                    </p>
                </div>

                {/* Features */}
                <div className="bg-slate-900/50 rounded-xl p-6 border border-white/5">
                    <h3 className="font-semibold mb-4 text-white flex items-center gap-2">
                        <ShieldCheck size={18} className="text-emerald-400" />
                        В комплект входит
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {(product.features || ['Высокое качество', 'Вечный доступ', 'Техподдержка']).map((feat, i) => (
                            <li key={i} className="flex items-center gap-2 text-slate-400 text-sm">
                                <Check size={16} className="text-indigo-400" /> {feat}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Actions */}
                <div className="space-y-4 pt-4 border-t border-white/10">
                    <Button 
                        size="lg" 
                        className="w-full text-lg h-14 rounded-xl shadow-xl shadow-indigo-600/20"
                        onClick={handleBuy}
                        isLoading={creatingOrder}
                    >
                        Купить сейчас — {formatPrice(product.price)}
                    </Button>
                    
                    <p className="text-center text-xs text-slate-500 flex items-center justify-center gap-1">
                        <Download size={12} /> Моментальная доставка на Email
                    </p>
                </div>
            </div>
        </div>
    </div>
  );
}