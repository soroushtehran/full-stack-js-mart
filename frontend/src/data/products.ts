import mobile1 from "../assets/images/products/mobile1.PNG";
import mobile2 from "../assets/images/products/mobile2.PNG";
import mobile3 from "../assets/images/products/mobile3.PNG";
import mobile4 from "../assets/images/products/mobile4.PNG";

export interface IproductsData {
    id: number,
    name: string,
    price: number,
    images: string[],
    description: string,
}

export const productsData: IproductsData[] = [
    {
        id: 1,
        name: "Product 1",
        price: 29.99,
        images: [mobile1, mobile2, mobile3, mobile4],
        description: "This is a high-quality smartphone designed for smooth daily performance."
    },
    {
        id: 2,
        name: "Product 2",
        price: 49.99,
        images: [mobile1, mobile2, mobile3, mobile4],
        description: "A budget-friendly phone with long-lasting battery and a clean design."
    },
    {
        id: 3,
        name: "Product 3",
        price: 55.99,
        images: [mobile1, mobile2, mobile3, mobile4],
        description: "A mid-range phone with a great camera and bright HD display."
    },
    {
        id: 4,
        name: "Product 4",
        price: 66.99,
        images: [mobile1, mobile2, mobile3, mobile4],
        description: "A premium device with fast charging and high performance."
    },
];
