import React from 'react'



export default function ProductDetails({params}:{params:{id:number}}) {
    const id=params.id
  return (
    <div>{id}</div>
  )
}
