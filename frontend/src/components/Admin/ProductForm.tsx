import { useState } from "react";

const ProductForm = () => {
    const [form, setForm] = useState({
        name: "",
        price: "",
        stock: "",
        category: "",
        image: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log(form); // بعداً میره سمت API
    };

    return (
        <form onSubmit={handleSubmit} style={styles.form}>
            <label htmlFor="name">Product Name</label>
            <input
                id="name"
                name="name"
                placeholder="Product name"
                onChange={handleChange}
            />

            <label htmlFor="price">Price</label>
            <input
                id="price"
                name="price"
                placeholder="Price"
                type="number"
                onChange={handleChange}
            />

            <label htmlFor="stock">Stock</label>
            <input
                id="stock"
                name="stock"
                placeholder="Stock"
                type="number"
                onChange={handleChange}
            />

            <label htmlFor="category">Category</label>
            <input
                id="category"
                name="category"
                placeholder="Category"
                onChange={handleChange}
            />

            <label htmlFor="image">Image URL</label>
            <input
                id="image"
                name="image"
                placeholder="Image URL"
                onChange={handleChange}
            />

            <button type="submit">Add Product</button>
        </form>

    );
};

const styles: { [key: string]: React.CSSProperties } = {
    form: {
        display: "flex",
        flexDirection: "column",
        gap: 12,
        width: 300,
    },
};

export default ProductForm;
