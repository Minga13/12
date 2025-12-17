import React from 'react';
import { HashRouter as Router, Routes, Route, ScrollRestoration } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import Success from './pages/Success';
import Partner from './pages/Partner';

// Using HashRouter for compatibility with static file serving requirements
// In a full Next.js environment, this would be the App Router structure.

const ScrollToTop = () => {
  const { pathname } = React.useMemo(() => window.location, []);
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/checkout/:orderId" element={<Checkout />} />
          <Route path="/success/:orderId" element={<Success />} />
          <Route path="/partner" element={<Partner />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
