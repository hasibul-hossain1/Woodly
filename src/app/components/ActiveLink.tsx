"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"

import React from 'react'

function ActiveLink({href,children}:{href:string,children:React.ReactNode}) {
    const pathname=usePathname()
    const isActive=pathname===href
  return (
    <Link href={href} className={`px-3 py-2 rounded-md transition-colors ${
        isActive
          ? "bg-primary text-white"
          : "text-gray-600 hover:bg-gray-200"
      }`}>
    {children}
    </Link>
  )
}

export default ActiveLink