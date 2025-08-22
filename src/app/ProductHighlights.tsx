import React from 'react';
import bookshelf from "@/assets/products/book shelf.webp";
import chair from "@/assets/products/chair.webp";
import diningTable from "@/assets/products/dining table.webp";
import light from "@/assets/products/light.webp";
import readingTable from "@/assets/products/reading table.webp";
import shoeRack from "@/assets/products/shoe rack.webp";
import sofa from "@/assets/products/sofa.webp";
import wardrobe from "@/assets/products/waredrob.webp";
import woodBench from "@/assets/products/wood bench.webp";
import woodCabinet from "@/assets/products/wood cabinet.webp";
import woodClock from "@/assets/products/wood clock.webp";
import teaTable from "@/assets/products/tea table.webp";
import { StaticImageData } from 'next/image';
import ProductCard from './components/ProductCard';


export interface Product{
    id:number;
    name:string;
    description:string;
    longDescription:string;
    price:number;
    image:StaticImageData
}

export const products:Product[]= [
  {
    id: 1,
    name: "Bookshelf",
    description: "Elegant wooden bookshelf to organize your books neatly.",
    longDescription:
      "Our handcrafted wooden bookshelf is made from premium oak, offering both durability and style. Perfect for living rooms or study areas, it keeps your books organized while adding a warm aesthetic to your space.",
    price: 199,
    image: bookshelf,
  },
  {
    id: 2,
    name: "Chair",
    description: "Comfortable handcrafted wooden chair for your living space.",
    longDescription:
      "This wooden chair is ergonomically designed for comfort and longevity. Hand-polished with eco-friendly varnish, it fits perfectly with any modern or rustic interior.",
    price: 89,
    image: chair,
  },
  {
    id: 3,
    name: "Dining Table",
    description: "Spacious wooden dining table perfect for family gatherings.",
    longDescription:
      "Made from solid teak, this dining table is sturdy and stylish. Seats up to 6 people and comes with a polished finish for easy cleaning and maintenance.",
    price: 399,
    image: diningTable,
  },
  {
    id: 4,
    name: "Light",
    description: "Stylish wooden light to add warmth to your interiors.",
    longDescription:
      "Handcrafted wooden lamp that brings natural charm to any room. Compatible with LED bulbs, it creates a warm and cozy ambiance.",
    price: 59,
    image: light,
  },
  {
    id: 5,
    name: "Reading Table",
    description: "Compact wooden reading table for study and work.",
    longDescription:
      "Perfect for students or home offices, this reading table is built from solid wood, featuring a smooth surface and a drawer for stationery or books.",
    price: 149,
    image: readingTable,
  },
  {
    id: 6,
    name: "Shoe Rack",
    description: "Durable wooden shoe rack to keep footwear organized.",
    longDescription:
      "Our wooden shoe rack holds up to 12 pairs of shoes. Made from sturdy wood with a polished finish, it keeps your entryway neat and stylish.",
    price: 79,
    image: shoeRack,
  },
  {
    id: 7,
    name: "Sofa",
    description: "Cozy wooden sofa with premium upholstery.",
    longDescription:
      "This wooden-framed sofa combines comfort and elegance. Comes with soft cushions and durable fabric, perfect for your living room.",
    price: 499,
    image: sofa,
  },
  {
    id: 8,
    name: "Wardrobe",
    description: "Spacious wooden wardrobe for your clothes and essentials.",
    longDescription:
      "Made of solid wood, this wardrobe provides ample space for clothes, accessories, and more. Smooth sliding doors and strong shelves for long-lasting use.",
    price: 599,
    image: wardrobe,
  },
  {
    id: 9,
    name: "Wood Bench",
    description: "Strong wooden bench suitable for indoors and outdoors.",
    longDescription:
      "Handcrafted wooden bench ideal for gardens, patios, or entryways. Weather-resistant and durable, adding both function and charm to any space.",
    price: 129,
    image: woodBench,
  },
  {
    id: 10,
    name: "Wood Cabinet",
    description: "Classic wooden cabinet for extra storage space.",
    longDescription:
      "Elegant wooden cabinet with shelves and drawers. Perfect for storing household items while enhancing your interior decor.",
    price: 259,
    image: woodCabinet,
  },
  {
    id: 11,
    name: "Wood Clock",
    description: "Artistic handcrafted wooden wall clock.",
    longDescription:
      "This wall clock is made from polished hardwood, blending functionality with aesthetics. Silent movement ensures peaceful interiors.",
    price: 49,
    image: woodClock,
  },
  {
    id: 12,
    name: "Tea Table",
    description: "Elegant tea table for relaxing moments with style.",
    longDescription:
      "Perfect for living rooms, this wooden tea table is handcrafted with attention to detail. Sturdy and polished for durability and elegance.",
    price: 179,
    image: teaTable,
  },
];


export default function ProductHighlights() {
  
  return (
    <section className="mt-40 px-4">
      <h3 className="text-center text-4xl mb-10 font-semibold">Product Highlights</h3>
      <div
        className="
          grid gap-6 justify-items-center
          grid-cols-1      
          lg:grid-cols-2
          xl:grid-cols-3
        "
      >
        {products.slice(6).reverse().map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

