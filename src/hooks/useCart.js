import { useState, useEffect, useCallback } from 'react';

export const useCart = (initialItems = []) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('bookhub_cart');
      return saved ? JSON.parse(saved) : initialItems;
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
      return initialItems;
    }
  });
  const [cartTotal, setCartTotal] = useState(0);
  const [itemCount, setItemCount] = useState(0);

  // Calcular totales cuando cambien los items y persistir en localStorage
  useEffect(() => {
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    
    setCartTotal(total);
    setItemCount(count);
    
    // Persistir en localStorage
    try {
      if (cartItems.length > 0) {
        localStorage.setItem('bookhub_cart', JSON.stringify(cartItems));
      } else {
        localStorage.removeItem('bookhub_cart');
      }
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [cartItems]);

  // Agregar item al carrito
  const addToCart = useCallback((book) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === book.id);
      
      if (existingItem) {
        // Actualizar cantidad si ya existe
        return prevItems.map(item =>
          item.id === book.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Agregar nuevo item
        return [...prevItems, { ...book, quantity: 1 }];
      }
    });
  }, []);

  // Actualizar cantidad de un item
  const updateQuantity = useCallback((itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  }, []);

  // Remover item del carrito
  const removeFromCart = useCallback((itemId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  }, []);

  // Limpiar carrito
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // Obtener item específico
  const getItem = useCallback((itemId) => {
    return cartItems.find(item => item.id === itemId);
  }, [cartItems]);

  // Verificar si un libro está en el carrito
  const isInCart = useCallback((bookId) => {
    return cartItems.some(item => item.id === bookId);
  }, [cartItems]);

  // Obtener cantidad de un item
  const getItemQuantity = useCallback((bookId) => {
    const item = cartItems.find(item => item.id === bookId);
    return item ? item.quantity : 0;
  }, [cartItems]);

  // Calcular subtotal
  const getSubtotal = useCallback(() => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  }, [cartItems]);

  // Calcular impuestos
  const getTax = useCallback(() => {
    return getSubtotal() * 0.16; // 16% IVA
  }, [getSubtotal]);

  // Calcular total
  const getTotal = useCallback(() => {
    return getSubtotal() + getTax();
  }, [getSubtotal, getTax]);

  // Obtener resumen del carrito
  const getCartSummary = useCallback(() => {
    return {
      totalItems: itemCount,
      totalValue: cartTotal,
      subtotal: getSubtotal(),
      tax: getTax(),
      total: getTotal()
    };
  }, [itemCount, cartTotal, getSubtotal, getTax, getTotal]);

  return {
    cartItems,
    cartTotal,
    itemCount,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getItem,
    isInCart,
    getItemQuantity,
    getSubtotal,
    getTax,
    getTotal,
    getCartSummary
  };
};
