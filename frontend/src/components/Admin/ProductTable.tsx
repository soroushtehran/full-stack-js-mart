import { Product } from "../../types/product";

const mockProducts: Product[] = [
    {
        _id: "1",
        name: "iPhone 15",
        price: 1200,
        stock: 10,
        category: "Mobile",
        image: "https://via.placeholder.com/60",
    },
    {
        _id: "2",
        name: "Samsung S24",
        price: 950,
        stock: 5,
        category: "Mobile",
        image: "https://via.placeholder.com/60",
    },
];

const ProductTable = () => {
    return (
        <table style={styles.table}>
            <thead>
                <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Category</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {mockProducts.map((product) => (
                    <tr key={product._id}>
                        <td>
                            <img src={product.image} style={styles.image} />
                        </td>
                        <td>{product.name}</td>
                        <td>${product.price}</td>
                        <td>{product.stock}</td>
                        <td>{product.category}</td>
                        <td>
                            <button style={styles.edit}>Edit</button>
                            <button style={styles.delete}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    table: {
        width: "100%",
        borderCollapse: "collapse",
    },
    image: {
        width: "50px",
        borderRadius: "6px",
    },
    edit: {
        marginRight: "10px",
        padding: "5px 10px",
    },
    delete: {
        padding: "5px 10px",
        backgroundColor: "#dc2626",
        color: "#fff",
        border: "none",
    },
};

export default ProductTable;
