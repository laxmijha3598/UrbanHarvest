import { useCallback, useMemo, useState } from 'react';
import { products } from '../data/products';
import { DELIVERY_CHARGE } from '../constants/order';
import { CartContext } from './cart-context';

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState({});
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  const addToCart = useCallback((productId) => {
    setCartItems((prev) => ({
      ...prev,
      [productId]: (prev[productId] ?? 0) + 1,
    }));
  }, []);

  const increaseQuantity = useCallback((productId) => {
    setCartItems((prev) => ({
      ...prev,
      [productId]: (prev[productId] ?? 0) + 1,
    }));
  }, []);

  const decreaseQuantity = useCallback((productId) => {
    setCartItems((prev) => {
      const currentQuantity = prev[productId] ?? 0;
      if (currentQuantity <= 1) {
        return Object.fromEntries(
          Object.entries(prev).filter(([id]) => id !== productId),
        );
      }
      return { ...prev, [productId]: currentQuantity - 1 };
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) =>
      Object.fromEntries(
        Object.entries(prev).filter(([id]) => id !== productId),
      ),
    );
  }, []);

  const placeOrder = useCallback(() => {
    const itemCount = Object.values(cartItems).reduce(
      (sum, quantity) => sum + quantity,
      0,
    );

    if (itemCount === 0) {
      return;
    }

    setOrderConfirmation(
      `Order placed successfully! ${itemCount} item${itemCount === 1 ? '' : 's'} on the way.`,
    );
    setCartItems({});
  }, [cartItems]);

  const cartLines = useMemo(() => {
    return Object.entries(cartItems)
      .map(([productId, quantity]) => {
        const product = products.find((item) => item.id === productId);
        if (!product) {
          return null;
        }
        return {
          product,
          quantity,
          lineTotal: product.price * quantity,
        };
      })
      .filter(Boolean);
  }, [cartItems]);

  const totalItems = useMemo(
    () => Object.values(cartItems).reduce((sum, quantity) => sum + quantity, 0),
    [cartItems],
  );

  const subtotal = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.lineTotal, 0),
    [cartLines],
  );

  const total = subtotal + (totalItems > 0 ? DELIVERY_CHARGE : 0);

  const value = useMemo(
    () => ({
      cartItems,
      cartLines,
      totalItems,
      subtotal,
      deliveryCharge: DELIVERY_CHARGE,
      total,
      orderConfirmation,
      addToCart,
      increaseQuantity,
      decreaseQuantity,
      removeFromCart,
      placeOrder,
    }),
    [
      cartItems,
      cartLines,
      totalItems,
      subtotal,
      total,
      orderConfirmation,
      addToCart,
      increaseQuantity,
      decreaseQuantity,
      removeFromCart,
      placeOrder,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
