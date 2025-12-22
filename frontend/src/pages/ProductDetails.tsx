import { useParams } from "react-router-dom";
import { IproductsData, productsData } from "../data/products";
import { useState } from "react";
import { useCart } from "../contexts/Cart/CartContex";

const ProductDetails: React.FC = () => {
    const { id } = useParams();
    const product: IproductsData | undefined = productsData.find((item) => item.id === Number(id));
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const { state, dispatch } = useCart();

    const addToCart = (product: IproductsData) => () => {
        dispatch({
            type: "ADD_TO_CART",
            payload: {
                ...product,
                image: product.images[0],
                count: 1,
            },
        })
    };

    if (!product) return <h2>Product not found</h2>;

    const handleNextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
    };

    const handlePrevImage = () => {
        setCurrentImageIndex((prev) =>
            prev === 0 ? product.images.length - 1 : prev - 1
        );
    };

    setTimeout(() => {
        handleNextImage()
    }, 2500);

    return (
        <div style={styles.container}>
            <div style={styles.imageBox}>
                <img
                    src={product.images[currentImageIndex]}
                    alt={product.name}
                    style={styles.image}
                />
                <div style={styles.buttonsNav}>
                    <button onClick={handlePrevImage}>{"<"}</button>
                    <button onClick={handleNextImage}>{">"}</button>
                </div>
            </div>

            <div style={styles.infoBox}>
                <h2>{product.name}</h2>
                <p style={styles.price}>${product.price.toFixed(2)}</p>
                <p style={styles.description}>{product.description}</p>
                <button style={styles.button} onClick={addToCart(product)} >Add to Cart</button>
            </div>
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    container: { display: "flex", gap: "20px", padding: "20px" },
    imageBox: { position: "relative" },
    image: { width: "300px", borderRadius: "10px", objectFit: "cover" },
    buttonsNav: {
        position: "absolute",
        bottom: 10,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        gap: "10px",
    },
    infoBox: { display: "flex", flexDirection: "column", justifyContent: "flex-start" },
    price: { fontSize: "1.2rem", fontWeight: "bold", marginBottom: "10px" },
    description: {
        fontSize: "1rem",
        color: "#444",
        marginBottom: "20px",
        display: "-webkit-box",
        WebkitLineClamp: 3,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
        textOverflow: "ellipsis",
    },
    button: { padding: "10px 15px", backgroundColor: "#2563eb", border: "none", color: "#fff", borderRadius: "5px", cursor: "pointer", width: "150px" },
};

export default ProductDetails;
