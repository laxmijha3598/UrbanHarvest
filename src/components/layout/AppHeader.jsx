import CartBadge from './CartBadge';

export default function AppHeader() {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <h1>UrbanHarvest</h1>
        <p>Fresh groceries at your doorstep</p>
      </div>
      <CartBadge />
    </header>
  );
}
