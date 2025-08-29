import { ProductsType } from "./type";
import ProductCard from "./ProductCard";
import Categories from "./Categories";
import Link from "next/link";
import Filter from "./Filter";

const products: ProductsType = [
    {
        id: 1,
        name: "Adidas Corefit T-Shirt",
        shortDescription: "A comfortable and stylish T-shirt, perfect for everyday wear.",
        description: "This Adidas Corefit T-shirt is made from high-quality cotton, ensuring comfort and durability. It features a classic design with the iconic Adidas logo, making it a versatile addition to your wardrobe. Perfect for casual outings or workouts.",
        price: 29.99,
        sizes: ["S", "M", "L", "XL"],
        colors: ["gray", "purple", "green"],
        image: {
            gray: "/products/img1.webp",
            purple: "/products/1p.png",
            green: "/products/1gr.png",
        },
    },
    {
        id: 2,
        name: "Puma Ultra Warm Zip",
        shortDescription: "A warm zip-up jacket ideal for colder weather.",
        description: "The Puma Ultra Warm Zip is designed to keep you warm during chilly days. Made with advanced thermal technology, it provides excellent insulation while remaining lightweight. The zip-up design allows for easy wear and removal, making it a practical choice for outdoor activities.",
        price: 59.99,
        sizes: ["s", "m", "l", "xl"],
        colors: ["Gray", "Green"],
        image: {
            gray: "/products/2g.png",
            green: "/products/2gr.png",
        },
    },
    {
        id: 3,
        name: "Nike Air Essentials Pullover",
        shortDescription: "A stylish and comfortable sneaker with a modern design.",
        description: "The Nike Air Essentials Pullover is a must-have for any sneaker enthusiast. It features a sleek design with a comfortable fit, making it perfect for both casual wear and athletic activities. The Air cushioning provides excellent support, ensuring all-day comfort.",
        price: 89.99,
        sizes: ["S", "M", "L"],
        colors: ["green", "blue", "black"],
        image: {
            green: "/products/3gr.png",
            blue: "/products/3b.png",
            black: "/products/3bl.png",
        },
    },
    {
        id: 4,
        name: "Nike Dri Flex T-shirt",
        shortDescription: "A lightweight and breathable t-shirt designed for active wear.",
        description: "The Nike Dri Flex T-shirt is crafted from moisture-wicking fabric, keeping you dry and comfortable during workouts. Its lightweight design allows for maximum breathability, making it ideal for high-intensity activities. The t-shirt features a modern fit and is available in various colors.",
        price: 39.99,
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "White", "Gray"],
        image: {
            black: "/products/4bl.png",
            white: "/products/4w.png",
            gray: "/products/4g.png",
        },
    },
    {
        id: 5,
        name: "Adidas Ultraboost Sneakers",
        shortDescription: "High-performance sneakers designed for comfort and style.",
        description: "The Adidas Ultraboost Sneakers are engineered for performance, featuring responsive cushioning and a supportive fit. These sneakers are perfect for running or casual wear, providing both style and functionality. Available in multiple colorways to suit your personal style.",
        price: 129.99,
        sizes: ["7", "8", "9", "10", "11"],
        colors: ["Black", "White", "Red"],
        image: {
            black: "/products/5bl.png",
            white: "/products/5w.png",
            red: "/products/5r.png",
        },
    },
    {
        id: 6,
        name: "Puma Ignite Running Shoes",
        shortDescription: "Lightweight running shoes designed for speed and agility.",
        description: "The Puma Ignite Running Shoes are built for speed, featuring a lightweight design and responsive cushioning. These shoes provide excellent support and traction, making them ideal for runners looking to improve their performance. Available in various colors to match your style.",
        price: 99.99,
        sizes: ["7", "8", "9", "10", "11"],
        colors: ["Blue", "Black", "White"],
        image: {
            blue: "/products/6b.png",
            black: "/products/6bl.png",
            white: "/products/6w.png",
        },
    },
    {
        id: 7,
        name: "Reebok Classic Leather Sneakers",
        shortDescription: "Timeless sneakers with a classic design.",
        description: "The Reebok Classic Leather Sneakers are a timeless choice for sneaker lovers. Made with premium leather, these sneakers offer durability and style. The classic design makes them versatile for various outfits, whether casual or sporty. Available in multiple colors to suit your taste.",
        price: 79.99,
        sizes: ["7", "8", "9", "10", "11"],
        colors: ["White", "Black", "Navy"],
        image: {
            white: "/products/7w.png",
            black: "/products/7bl.png",
            navy: "/products/7n.png",
        },
    },
    {
        id: 8,
        name: "New Balance Fresh Foam Running Shoes",
        shortDescription: "Comfortable running shoes with advanced cushioning technology.",
        description: "The New Balance Fresh Foam Running Shoes are designed for comfort and performance. Featuring advanced cushioning technology, these shoes provide excellent support for long runs. The breathable upper ensures your feet stay cool, making them perfect for any running enthusiast.",
        price: 109.99,
        sizes: ["7", "8", "9", "10", "11"],
        colors: ["Gray", "Blue", "Black"],
        image: {
            gray: "/products/8g.png",
            blue: "/products/8b.png",
            black: "/products/8bl.png",
        },
    },
];

const ProductList = ({category,params}:{category:string, params:"homepage" | "products"}) => {
  return (
    <div className="w-full">
        <Categories />
        {params === "products" && <Filter/>}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <Link
          href={category ? `/products/?category=${category}` : "/products"}
          className="flex justify-end mt-4 underline text-sm text-gray-500"
        >
          View all products
        </Link>
      </div>
  );
};

export default ProductList;