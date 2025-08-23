import Image from "next/image";
import PriButton from "@/app/components/PriButton";
import BackButton from "@/app/components/BackButton";
import { Product } from "@/app/ProductHighlights";


export default async function ProductDetails({ params }: {params:{id:string}}) {
  const id=params.id
 const res=await fetch(`${process.env.BASE_URL}/api/products/${id}`)

  if (!res.ok) {
    throw new Error("failed to fetch")
  }

  const product:Product=await res.json()
    
  return (
    <div className="flex justify-center mt-20 px-4">
      <div className="card lg:card-side shadow-xl max-w-5xl">
        <figure className="lg:w-1/2">
          <Image
            src={product.image}
            alt={product.name}
            width={380}
            height={600}
            className="object-cover w-full h-full"
          />
        </figure>
        <div className="card-body lg:w-1/2">
          <h2 className="card-title text-2xl">{product.name}</h2>
          <p className="text-gray-600 text-lg">{product.description}</p>
          <p className="text-gray-600">{product.longDescription}</p>
          <p className="text-xl font-bold mt-4">Price: ${product.price}</p>
          <div className="card-actions mt-6">
            <PriButton>Add to cart</PriButton>
            <BackButton/>
          </div>
        </div>
      </div>
    </div>
  );
}
