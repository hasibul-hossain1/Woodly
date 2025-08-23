import React from 'react'
import {Product} from '@/app/ProductHighlights'
import Image from 'next/image'
import PriButton from './PriButton'
import Link from 'next/link'

export default function ProductCard({product}:{product:Product}) {

  return (
    <div className="card w-96 shadow-sm">
  <figure>
    <Image
      src={product.image}
      width={380}
      height={300}
      alt={product.name} 
      className='rounded-t-md object-center object-cover border-slate-200 border-2 hover:scale-105 transition-transform duration-200'/>
  </figure>
  <div className="card-body">
    <div className='flex justify-between items-center'>
    <h2 className="card-title text-2xl">{product.name}</h2>
    <div className="badge bg-secondary text-white badge-xl">$ {product.price}</div>
    </div>
    <p>{product.description}</p>
    <div className="card-actions justify-end">
      <Link href={`/products/${product._id}`}><PriButton>View Details</PriButton></Link>
    </div>
  </div>
</div>
  )
}
