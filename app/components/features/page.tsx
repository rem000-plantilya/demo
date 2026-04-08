// app/components/FeaturedProducts.tsx
'use client'

import { useState } from 'react'

interface Product {
  id: number
  name: string
  price: number
  seller: string
  image: string
  rating: number
}

const sampleProducts: Product[] = [
  {
    id: 1,
    name: 'Fresh Vegetables Pack',
    price: 299,
    seller: 'Juan\'s Farm',
    image: '/api/placeholder/300/200',
    rating: 4.8
  },
  {
    id: 2,
    name: 'Handmade Bag',
    price: 899,
    seller: 'Maria Crafts',
    image: '/api/placeholder/300/200',
    rating: 4.5
  },
  {
    id: 3,
    name: 'Home-cooked Meal',
    price: 199,
    seller: 'Lola\'s Kitchen',
    image: '/api/placeholder/300/200',
    rating: 4.9
  },
  {
    id: 4,
    name: 'Custom T-shirt',
    price: 499,
    seller: 'Design Hub',
    image: '/api/placeholder/300/200',
    rating: 4.3
  }
]

export default function FeaturedProducts() {
  const [cart, setCart] = useState<number[]>([])

  const addToCart = (productId: number) => {
    setCart([...cart, productId])
  }

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sampleProducts.map((product) => (
            <div key={product.id} className="card bg-base-100 shadow-xl">
              <figure>
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-48 w-full object-cover"
                />
              </figure>
              <div className="card-body">
                <h3 className="card-title text-lg">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">
                    ₱{product.price}
                  </span>
                  <div className="badge badge-secondary">
                    {product.rating} ★
                  </div>
                </div>
                <p className="text-sm text-gray-600">by {product.seller}</p>
                <div className="card-actions justify-end mt-4">
                  <button
                    onClick={() => addToCart(product.id)}
                    className="btn btn-primary btn-sm"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
