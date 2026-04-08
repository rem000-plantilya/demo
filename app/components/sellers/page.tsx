// app/components/NearbySellers.tsx
interface Seller {
  id: number
  name: string
  rating: number
  distance: number
  category: string
  image: string
}

const nearbySellers: Seller[] = [
  {
    id: 1,
    name: 'Juan\'s Farm Fresh',
    rating: 4.8,
    distance: 0.5,
    category: 'Food & Groceries',
    image: '/api/placeholder/80/80'
  },
  {
    id: 2,
    name: 'Maria\'s Handicrafts',
    rating: 4.5,
    distance: 1.2,
    category: 'Clothing & Crafts',
    image: '/api/placeholder/80/80'
  },
  {
    id: 3,
    name: 'Lola\'s Kitchen',
    rating: 4.9,
    distance: 0.8,
    category: 'Food & Meals',
    image: '/api/placeholder/80/80'
  },
  {
    id: 4,
    name: 'Design Hub PH',
    rating: 4.3,
    distance: 1.5,
    category: 'Services & Design',
    image: '/api/placeholder/80/80'
  }
]

export default function NearbySellers() {
  return (
    <section className="py-12 bg-base-200">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Nearby Sellers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {nearbySellers.map((seller) => (
            <div key={seller.id} className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <div className="flex items-center gap-4">
                  <div className="avatar">
                    <div className="w-16 rounded-full">
                      <img src={seller.image} alt={seller.name} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="card-title text-lg">{seller.name}</h3>
                    <p className="text-sm text-gray-600">{seller.category}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="badge badge-primary">
                        {seller.rating} ★
                      </div>
                      <div className="badge badge-outline">
                        {seller.distance} km away
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card-actions justify-end mt-4">
                  <button className="btn btn-outline btn-sm">Visit Store</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
