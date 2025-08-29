"use client"

import { ShoppingCart as CartIcon } from "lucide-react"
import Link from "next/link"

const ShoppingCartIcon = () => {
  const itemsCount = 0 // Aquí puedes conectar el estado real del carrito

  return (
    <Link href="/cart" className="relative inline-block">
      <CartIcon size={20} className="text-gray-700" />
      {itemsCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-amber-400 text-gray-600 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
          {itemsCount}
        </span>
      )}
    </Link>
  )
}

export default ShoppingCartIcon

