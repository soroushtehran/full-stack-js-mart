import React from "react";

interface CartItemProps {
    id: number;
    name: string;
    price: number;
    images: string[];
    quantity: number;
    onIncrease: (id: number) => void;
    onDecrease: (id: number) => void;
    onRemove: (id: number) => void;
}

const CartItem: React.FC<CartItemProps> = ({
    id,
    name,
    price,
    images,
    quantity,
    onIncrease,
    onDecrease,
    onRemove,
}) => {
    return (
        <div style={styles.container}>
            <img src={images[0]} alt={name} style={styles.image} />
            <div style={styles.info}>
                <h3>{name}</h3>
                <p>${price.toFixed(2)}</p>
                <div style={styles.controls}>
                    <button onClick={() => onDecrease(id)}>-</button>
                    <span>{quantity}</span>
                    <button onClick={() => onIncrease(id)}>+</button>
                    <button onClick={() => onRemove(id)} style={styles.remove}>
                        Remove
                    </button>
                </div>
            </div>
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        display: "flex",
        gap: "20px",
        marginBottom: "15px",
        borderBottom: "1px solid #ddd",
        paddingBottom: "10px",
        alignItems: "center",
    },
    image: {
        width: "80px",
        height: "80px",
        objectFit: "cover",
        borderRadius: "6px",
    },
    info: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
    },
    controls: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginTop: "5px",
    },
    remove: {
        marginLeft: "auto",
        backgroundColor: "red",
        color: "#fff",
        border: "none",
        borderRadius: "4px",
        padding: "5px 10px",
        cursor: "pointer",
    },
};

export default CartItem;
