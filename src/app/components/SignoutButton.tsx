"use client"
import { signOut } from 'next-auth/react'
import React from 'react'

function SignoutButton() {
  return (
    <button onClick={()=>signOut({redirectTo:'/'})} className="btn btn-ghost text-xl">Signout</button>
  )
}

export default SignoutButton