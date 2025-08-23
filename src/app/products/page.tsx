import React, { use } from 'react'
import ProductCard from '../components/ProductCard'
import { Product } from '../ProductHighlights'

export const fetchProducts=async()=>{
  const res=await fetch(`${process.env.BASE_URL}/api/products`,{cache:'no-store'})
    if (!res.ok) {
      throw new Error("failed to fetch")
    }
  
    return res.json()
}

export default function AllProducts() {
  const products:Product[]=use(fetchProducts())

  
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
                {products.reverse().map((product) => {
                 return <ProductCard key={product._id} product={product} />

                }
                
                )}
              </div>
    </section>
  )
}
