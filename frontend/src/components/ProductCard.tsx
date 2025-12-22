// frontend/src/components/ProductCard.tsx
import { Link } from "react-router-dom";
import { useCart } from "../contexts/Cart/CartContex";

interface ProductCardProps {
    name: string;
    price: number;
    id: number;
    images: string[];
}

const ProductCard: React.FC<ProductCardProps> = ({ name, price, images, id }) => {
    const { state, dispatch } = useCart();


    const addToCart = () => {
        dispatch({
            type: "ADD_TO_CART",
            payload: {
                id: id,
                name: name,
                price: price,
                image: images[0],
                count: 1,
            },
        })
    };


    return (
        <div style={styles.card}>
            <img src={images[0]} alt={name} style={styles.image} />
            <h3 style={styles.name}>{name}</h3>
            <p style={styles.price}>${price.toFixed(2)}</p>
            <div style={styles.buttons}>
                <button style={styles.button} onClick={addToCart} >Add to Cart</button>
                <Link to={`/product/${id}`}>
                    <button style={styles.button}>More Details</button>
                </Link>

            </div>
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    card: {
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "10px",
        textAlign: "center",
        width: "300px",
        backgroundColor: "#fff",
    },
    image: {
        width: "100%",
        height: "200px",
        objectFit: "fill",
        borderRadius: "6px",
    },
    name: {
        fontSize: "1rem",
        margin: "10px 0 5px 0",
    },
    price: {
        fontSize: "0.9rem",
        color: "#555",
        marginBottom: "10px",
    },
    button: {
        backgroundColor: "#2563eb",
        color: "#fff",
        border: "none",
        padding: "8px 12px",
        borderRadius: "4px",
        cursor: "pointer",
    },
    buttons: {
        display: "flex",
        justifyContent: "space-between",
        gap: "10px",
    },
};

export default ProductCard;
