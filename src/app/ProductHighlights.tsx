import React from 'react';
import ProductCard from './components/ProductCard';


export interface Product{
    _id?:string;
    name:string;
    description:string;
    longDescription:string;
    price:number;
    image:string;
}



export default async function ProductHighlights() {
  const res=await fetch(`${process.env.BASE_URL}/api/products`,{cache:'no-store'})
  if (!res.ok) {
    throw new Error("failed to fetch")
  }

  const products:Product[]=await res.json()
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
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}

