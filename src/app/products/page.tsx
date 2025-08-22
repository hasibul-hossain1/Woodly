import React from 'react'
import { products } from '../ProductHighlights'
import ProductCard from '../components/ProductCard'

export default function AllProducts() {
  return (
    <section className='mt-20'>
       <h3 className="text-center text-4xl mb-10 font-semibold">All Product</h3> 
        <div className='divider'/>
        <div
                className="
                  grid gap-6 justify-items-center
                  grid-cols-1      
                  lg:grid-cols-2
                  xl:grid-cols-3
                "
              >
                {products.reverse().map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
    </section>
  )
}
