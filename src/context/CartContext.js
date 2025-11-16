import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadCart();
    } else {
      setCart([]);
    }
  }, [user]);

  const loadCart = async () => {
    try {
      setLoading(true);
      const data = await api.getCart();
      setCart(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to load cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      const data = await api.addToCart(productId, quantity);
      if (data.cart) {
        setCart(data.cart);
      }
      return { success: true };
    } catch (error) {
      return { success: false, message: 'Failed to add to cart' };
    }
  };

  const updateCartItem = async (productId, quantity) => {
    try {
      const data = await api.updateCartItem(productId, quantity);
      if (data.cart) {
        setCart(data.cart);
      }
      return { success: true };
    } catch (error) {
      return { success: false, message: 'Failed to update cart' };
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const data = await api.removeFromCart(productId);
      if (data.cart) {
        setCart(data.cart);
      }
      return { success: true };
    } catch (error) {
      return { success: false, message: 'Failed to remove from cart' };
    }
  };

  const clearCart = async () => {
    try {
      await api.clearCart();
      setCart([]);
      return { success: true };
    } catch (error) {
      return { success: false, message: 'Failed to clear cart' };
    }
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      cart,
      loading,
      addToCart,
      updateCartItem,
      removeFromCart,
      clearCart,
      getCartTotal,
      getCartItemCount,
      loadCart
    }}>
      {children}
    </CartContext.Provider>
  );
};

