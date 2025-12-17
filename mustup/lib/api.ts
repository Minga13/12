import { Product, Order, CreateOrderRequest } from './types';

// Safely access process.env or fallback to prevent "process is not defined" error in browser
const getApiBaseUrl = () => {
  try {
    if (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_API_BASE_URL) {
      return process.env.NEXT_PUBLIC_API_BASE_URL;
    }
  } catch (e) {
    // Ignore error
  }
  return 'https://api.mustup.demo/v1';
};

const API_BASE_URL = getApiBaseUrl();

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || `API Error: ${response.statusText}`);
  }
  return response.json();
}

export const api = {
  // GET /products
  getProducts: async (): Promise<Product[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/products`);
      return handleResponse<Product[]>(response);
    } catch (error) {
      // MOCK DATA FOR MUSTUP
      return [
        // Single Products - 790 RUB each
        {
          id: 'tracker-habit',
          title: 'Трекер привычек',
          description: 'Возьмите под контроль свои рутинные дела. Удобная система для формирования полезных привычек.',
          price: 790,
          category: 'Планирование',
          imageUrl: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=2672&auto=format&fit=crop',
          tags: ['Notion', 'Excel'],
          features: ['Ежедневный мониторинг', 'Статистика прогресса', 'Темная тема', 'Мобильная версия']
        },
        {
          id: 'tracker-task',
          title: 'Трекер задач',
          description: 'Мощный инструмент для управления проектами. Матрица Эйзенхауэра внутри.',
          price: 790,
          category: 'Продуктивность',
          imageUrl: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=2668&auto=format&fit=crop',
          tags: ['Notion', 'PDF'],
          features: ['Система приоритетов', 'Дедлайны', 'Календарный вид', 'Архив выполненного']
        },
        {
          id: 'tracker-finance',
          title: 'Трекер финансов',
          description: 'Полный контроль доходов и расходов. Визуализируйте свои траты.',
          price: 790,
          category: 'Финансы',
          imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2626&auto=format&fit=crop',
          tags: ['Excel', 'Google Sheets'],
          features: ['Автоматический подсчет', 'Категории трат', 'План бюджета', 'Мультивалютность']
        },
        {
          id: 'planner-weekly',
          title: 'Недельный планер',
          description: 'Классический планер для тех, кто любит видеть всю неделю как на ладони.',
          price: 790,
          category: 'Планирование',
          imageUrl: 'https://images.unsplash.com/photo-1506784365847-bbad939e9335?q=80&w=2668&auto=format&fit=crop',
          tags: ['Printable', 'PDF'],
          features: ['Блок для заметок', 'Фокус недели', 'Трекер воды', 'Список покупок']
        },
        // Combos - 1490 RUB
        {
          id: 'combo-prod',
          title: 'Комбо: Продуктивность',
          description: 'Идеальный старт. Трекер привычек + Трекер задач.',
          price: 1490,
          originalPrice: 1580,
          category: 'Наборы',
          imageUrl: 'https://images.unsplash.com/photo-1499750310159-5b5f38e31639?q=80&w=2668&auto=format&fit=crop',
          isPopular: false,
          tags: ['Выгодно'],
          features: ['Трекер привычек', 'Трекер задач', 'Гайд по внедрению', 'Бессрочный доступ']
        },
        {
          id: 'combo-finance',
          title: 'Комбо: Порядок',
          description: 'Деньги и время под контролем. Трекер финансов + Недельный планер.',
          price: 1490,
          originalPrice: 1580,
          category: 'Наборы',
          imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2670&auto=format&fit=crop',
          tags: ['Выгодно'],
          features: ['Трекер финансов', 'Недельный планер', 'Видео-инструкция', 'Поддержка']
        },
        // All in One - 2290 RUB
        {
          id: 'combo-all',
          title: 'Четыре в одном',
          description: 'Полный арсенал для тотального контроля жизни. Все трекеры и планеры в одном пакете.',
          price: 2290,
          originalPrice: 3160,
          category: 'Наборы',
          imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2670&auto=format&fit=crop',
          isPopular: true,
          tags: ['Хит продаж', 'Best Offer'],
          features: ['Все 4 продукта', 'Приоритетная поддержка', 'Бонусные материалы', 'Доступ к обновлениям']
        }
      ];
    }
  },

  // GET /products/:id
  getProduct: async (id: string): Promise<Product> => {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        return handleResponse<Product>(response);
    } catch (error) {
        // Simple mock retrieval by ID
        const allProducts = await api.getProducts();
        const product = allProducts.find(p => p.id === id);
        if (!product) throw new Error('Product not found');
        return product;
    }
  },

  // POST /orders
  createOrder: async (data: CreateOrderRequest): Promise<Order> => {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<Order>(response);
  },

  // GET /orders/:id
  getOrder: async (id: string): Promise<Order> => {
    const response = await fetch(`${API_BASE_URL}/orders/${id}`);
    return handleResponse<Order>(response);
  },

  // POST /payments/test-confirm
  confirmPayment: async (orderId: string): Promise<Order> => {
    const response = await fetch(`${API_BASE_URL}/payments/test-confirm`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId }),
    });
    return handleResponse<Order>(response);
  },
};