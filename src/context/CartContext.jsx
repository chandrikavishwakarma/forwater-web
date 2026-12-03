import { useMemo, useState } from 'react';
import { CartContext } from './useCart';

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isBagOpen, setIsBagOpen] = useState(false);

  const addToBag = (service) => {
    setItems((prev) => {
      if (prev.some((item) => item.id === service.id)) return prev;
      return [...prev, { ...service, quantity: 1 }];
    });
    setIsBagOpen(true);
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearBag = () => {
    setItems([]);
  };

  const totalCount = useMemo(() => items.length, [items]);

  const value = {
    items,
    isBagOpen,
    setIsBagOpen,
    addToBag,
    removeItem,
    clearBag,
    totalCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
