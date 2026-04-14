import React from 'react'
import SellerCard from '../card/SellerCard'

function FeaturedSellers() {
  return (
     <div className="mx-4 md:mx-10 py-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl pb-10 font-black text-center">
          Featured Sellers
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            <SellerCard />
            <SellerCard />
            <SellerCard />
        </div>
      </div>
    </div>
  )
}

export default FeaturedSellers
