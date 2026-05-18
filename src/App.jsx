import AppHeader from './components/layout/AppHeader';
import ProductListing from './components/products/ProductListing';
import Cart from './components/cart/Cart';
import OrderSummary from './components/order/OrderSummary';
import { CartProvider } from './context/CartProvider';
import './App.css';

function App() {
  return (
    <CartProvider>
      <div className="app">
        <AppHeader />
        <main className="app-main">
          <ProductListing />
          <aside className="app-sidebar">
            <Cart />
            <OrderSummary />
          </aside>
        </main>
      </div>
    </CartProvider>
  );
}

export default App;
