import React, { createContext, useContext, useEffect, useReducer } from "react";
import { cartReducer, cartInitialState } from "./cartReducer";
import { CartState, CartAction } from "./cartTypes";

interface CartContextType {
    state: CartState;
    dispatch: React.Dispatch<CartAction>;
}

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(cartReducer, cartInitialState, () => {
        const stored = localStorage.getItem('CartData');
        return stored ? JSON.parse(stored) : cartInitialState;
    });

    useEffect(() => {
        if (state) {
            localStorage.setItem('CartData', JSON.stringify(state))
        } else {
            localStorage.removeItem('CartData')
        }
    }, [state]);

    return (
        <CartContext.Provider value={{ state, dispatch }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used inside CartProvider");
    }
    return context;
};
