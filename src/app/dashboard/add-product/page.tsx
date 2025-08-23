"use client";
import React, {useState } from "react";
import { Product } from "../../ProductHighlights";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { toast } from "react-toastify";
import Loader from "@/app/components/Loader";
import { useRouter } from "next/navigation";


const AddProduct = () => {
  const [loading,setLoading]=useState(false)
  const router=useRouter()
    const [product,setProduct]=useState<Product>({
        name:'',
        description:'',
        image:'',
        longDescription:'',
        price:0,
    })
    const {status}=useSession()
    
    if (status==='loading') return <p>Loading...</p>
    if (status==='unauthenticated') redirect('/login')
      if (loading) return <Loader/>
    const handleChange=(e:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)=>{
        const key=e.target.name
        const value=e.target.value
        setProduct({...product,[key]:value})
    }

    const handleAddProduct=async (e:React.FormEvent<HTMLFormElement>)=>{
        try {
          setLoading(true)
            e.preventDefault()
        const res=await fetch('/api/products',{
            method:"POST",
            headers:{
                "content-type":"application/json"
            },
            body:JSON.stringify(product)
        })
        if (!res.ok) {
            throw new Error("Failed to add product")
        }
        toast.success("Product added Successfully")
        return await res.json()
      } catch (error: unknown) {
  if (error instanceof Error) toast.error(error.message);
  else toast.error("Something went wrong");
}finally{
        setLoading(false)
        setProduct({description:'',image:'',longDescription:'',name:'',price:0})
        router.push('/products')
        }
    }


  return (
    <div className="max-w-3xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Add New Product</h2>
      <form
      onSubmit={handleAddProduct}
        className="space-y-4 bg-base-200 p-6 rounded-xl shadow"
      >
        <input
          type="text"
          name="name"
          value={product.name}
          onChange={handleChange}
          placeholder="Product Name"
          className="input input-bordered w-full"
          required
        />
        <input
          type="text"
          name="description"
          value={product.description}
          onChange={handleChange}
          placeholder="Short Description"
          className="input input-bordered w-full"
          required
        />
        <input
          type="url"
          name="image"
          value={product.image}
          onChange={handleChange}
          placeholder="Product Photo Url"
          className="input input-bordered w-full"
          required
        />
        <textarea
          name="longDescription"
          value={product.longDescription}
          onChange={handleChange}
          placeholder="Long Description"
          className="textarea textarea-bordered w-full"
          required
        />
        <input
          type="number"
          value={product.price}
          onChange={handleChange}
          name="price"
          placeholder="Price"
          className="input input-bordered w-full"
          required
        />
        <button type="submit" className="btn btn-primary w-full">
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
