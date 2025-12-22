import { Link } from "react-router-dom";
import ProductTable from "../../components/Admin/ProductTable";

const Products = () => {
    return (
        <div>
            <h1 style={styles.title}>Products</h1>
            <Link to='/admin/add-product' style={styles.addButton} >
                Add Product
            </Link>
            <ProductTable />
        </div>
    );
};

const styles = {
    title: {
        marginBottom: "20px",
    },
    addButton: {
        backgroundColor: "#4CAF50",
        color: "white",
        border: "none",
        padding: "10px 15px",
        borderRadius: "5px",
        cursor: "pointer",
        marginBottom: "5px",
        display: 'inline-block',

    },
};

export default Products;
