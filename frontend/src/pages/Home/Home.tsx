// frontend/src/pages/Home.tsx

import { productsData } from "../../data/products";
import Banner from "./Banner";
import Products from "./Products";


const Home: React.FC = () => {
    console.log(productsData)
    return (
        <div>
            <Banner />
            <Products />
        </div>
    );
};

export default Home;
