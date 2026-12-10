export type Category = "electronics" | "clothing" | "home";

export interface Product {
  id: string;
  title: string;
  price: number;
  category: Category;
  image: string;
  description: string;
  rating: number;
}

export const categories = [
  { value: "all", label: "All" },
  { value: "electronics", label: "Electronics" },
  { value: "clothing", label: "Clothing" },
  { value: "home", label: "Home" },
] as const;

export const products: Product[] = [
  { id:"running-shoes", title:"Running Shoes", price:99, category:"clothing", image:"/products/running-shoes.webp", description:"Lightweight running shoes with breathable uppers and cushioned soles for everyday movement.", rating:4.5 },
  { id:"wireless-headphones", title:"Wireless Headphones", price:199, category:"electronics", image:"/products/wireless-headphones.svg", description:"Comfortable over-ear wireless headphones designed for music, calls and focused listening.", rating:4.4 },
  { id:"backpack", title:"Backpack", price:129, category:"clothing", image:"/products/backpack.webp", description:"A versatile everyday backpack with a roomy main compartment and adjustable padded straps.", rating:4.6 },
  { id:"smartwatch", title:"Smartwatch", price:249, category:"electronics", image:"/products/smartwatch.webp", description:"A sleek smartwatch with an easy-to-read display and useful daily activity features.", rating:4.5 },
  { id:"sunglasses", title:"Sunglasses", price:149, category:"clothing", image:"/products/sunglasses.webp", description:"Classic dark-frame sunglasses with a timeless design for everyday wear.", rating:4.3 },
  { id:"digital-camera", title:"Digital Camera", price:499, category:"electronics", image:"/products/digital-camera.webp", description:"A compact digital camera for capturing memories, travel and everyday moments.", rating:4.7 },
  { id:"t-shirt", title:"T-shirt", price:29, category:"clothing", image:"/products/t-shirt.webp", description:"A soft blue crew-neck T-shirt with a relaxed fit and easy everyday styling.", rating:4.2 },
  { id:"smartphone", title:"Smartphone", price:699, category:"electronics", image:"/products/smartphone.webp", description:"A contemporary smartphone with a vibrant display, sleek design and everyday performance.", rating:4.5 },
  { id:"table-lamp", title:"Table Lamp", price:59, category:"home", image:"/products/table-lamp.svg", description:"A warm-toned table lamp with a fabric-inspired shade, ideal for a cozy reading corner.", rating:4.4 },
];

export const getProduct = (id: string) => products.find(product => product.id === id);
export const money = (price: number) => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(price);
