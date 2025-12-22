// src/pages/Cart/CartPage.tsx

import { useCart } from "../../contexts/Cart/CartContex";
import { getTotalPrice } from "../../contexts/Cart/cartUtils";

const CartPage: React.FC = () => {
    const { state, dispatch } = useCart();
    const totalPrice = getTotalPrice(state.items);

    if (state.items.length === 0) {
        return <h2 style={{ textAlign: "center" }}>Your cart is empty 🛒</h2>;
    }

    return (
        <div style={styles.container}>
            <h2>Your Cart</h2>

            <div style={styles.itemsContainer}>
                {state.items.map((item) => (
                    <div key={item.id} style={styles.item}>
                        <img src={item.image} alt={item.name} style={styles.image} />

                        <div style={styles.info}>
                            <h3>{item.name}</h3>
                            <p>${item.price.toFixed(2)}</p>

                            <div style={styles.qtyControls}>
                                <button
                                    onClick={() =>
                                        dispatch({ type: "DECREASE", payload: item.id })
                                    }
                                >
                                    -
                                </button>

                                <span style={styles.count}>{item.count}</span>

                                <button
                                    onClick={() =>
                                        dispatch({ type: "INCREASE", payload: item.id })
                                    }
                                >
                                    +
                                </button>
                            </div>

                            <button
                                style={styles.remove}
                                onClick={() =>
                                    dispatch({ type: "REMOVE_FROM_CART", payload: item.id })
                                }
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div style={styles.totalBox}>
                <h3>Total: ${totalPrice.toFixed(2)}</h3>
                <button style={styles.checkout}>Checkout</button>
            </div>
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        padding: "20px",
        maxWidth: "800px",
        margin: "auto",
    },
    itemsContainer: {
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        marginTop: "20px",
    },
    item: {
        display: "flex",
        gap: "15px",
        border: "1px solid #ddd",
        padding: "10px",
        borderRadius: "8px",
    },
    image: {
        width: "120px",
        height: "120px",
        borderRadius: "8px",
        objectFit: "cover",
    },
    info: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
    },
    qtyControls: {
        display: "flex",
        gap: "10px",
        alignItems: "center",
    },
    count: {
        minWidth: "25px",
        textAlign: "center",
        fontWeight: "bold",
    },
    remove: {
        backgroundColor: "#ef4444",
        color: "white",
        border: "none",
        padding: "6px 10px",
        borderRadius: "5px",
        cursor: "pointer",
        width: "90px",
        marginTop: "10px",
    },
    totalBox: {
        borderTop: "1px solid #ccc",
        paddingTop: "20px",
        marginTop: "30px",
        textAlign: "right",
    },
    checkout: {
        backgroundColor: "#2563eb",
        color: "#fff",
        padding: "10px 15px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        marginTop: "10px",
    },
};

export default CartPage;
