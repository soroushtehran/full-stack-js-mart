import { CartState, CartAction, CartItem } from "./cartTypes";

export const cartInitialState: CartState = {
    items: [],
};

export const cartReducer = (state: CartState, action: CartAction): CartState => {
    switch (action.type) {
        case "ADD_TO_CART": {
            const exists = state.items.find((i) => i.id === action.payload.id);

            if (exists) {
                return {
                    ...state,
                    items: state.items.map((item: CartItem) =>
                        item.id === action.payload.id
                            ? { ...item, count: item.count + 1 }
                            : item
                    ),
                };
            }

            return {
                ...state,
                items: [...state.items, { ...action.payload, count: 1 }],
            };
        }

        case "REMOVE_FROM_CART":
            return {
                ...state,
                items: state.items.filter((i) => i.id !== action.payload),
            };

        case "INCREASE":
            return {
                ...state,
                items: state.items.map((i) =>
                    i.id === action.payload ? { ...i, count: i.count + 1 } : i
                ),
            };

        case "DECREASE":
            return {
                ...state,
                items: state.items
                    .map((i) =>
                        i.id === action.payload ? { ...i, count: i.count - 1 } : i
                    )
                    .filter((i) => i.count > 0),
            };

        case "CLEAR_CART":
            return {
                ...cartInitialState
            };

        default:
            return state;
    }
};
