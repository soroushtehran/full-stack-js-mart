import ProductCard from "../../components/ProductCard";
import { productsData } from "../../data/products";

export default function Products() {
    console.log(productsData)
    return (
        <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
            {productsData?.map((product) => (
                <ProductCard key={product.id} {...product} />
            ))}
        </div>
    )
}
