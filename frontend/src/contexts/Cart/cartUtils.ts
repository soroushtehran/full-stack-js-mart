import { CartItem } from "./cartTypes";

export const getTotalItems = (items: CartItem[]) => {
    return items?.reduce((sum, item) => sum + item.count, 0) ?? 0;
};

export const getTotalPrice = (items: CartItem[]) => {
    return items?.reduce((sum, item) => sum + item.count * item.price, 0) ?? 0;
};
