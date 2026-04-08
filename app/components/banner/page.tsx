// app/components/Banner.tsx
export default function Banner() {
  return (
    <div className="hero bg-primary text-primary-content py-12">
      <div className="hero-content text-center">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold">Support Local!</h1>
          <p className="py-6 text-lg">
            Discover amazing products from your neighborhood sellers. 
            Shop local and support your community!
          </p>
          <button className="btn btn-secondary">Shop Now</button>
        </div>
      </div>
    </div>
  )
}
