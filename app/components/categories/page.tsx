import Link from 'next/link'

const categories = [
  { name: 'Food', icon: '🍔', slug: 'food' },
  { name: 'Groceries', icon: '🛒', slug: 'groceries' },
  { name: 'Clothing', icon: '👕', slug: 'clothing' },
  { name: 'Services', icon: '🔧', slug: 'services' },
]

export default function CategoriesSection() {
  return (
    <section className="py-12 bg-base-200">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow"
            >
              <div className="card-body text-center">
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="card-title justify-center">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
