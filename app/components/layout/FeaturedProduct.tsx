import React from 'react'
import ProductCard from '../card/ProductCard'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowDown } from '@fortawesome/free-solid-svg-icons'

function FeaturedProduct() {
  return (
    <div className="mx-4 md:mx-10 py-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl pb-10 font-black text-center">
          Featured Products
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          <ProductCard />
          <ProductCard />
          <ProductCard />

          <ProductCard />
          <ProductCard />
          <ProductCard />

        </div>
        <div className='flex flex-col p-5'>
          <button className='btn  btn-primary'>Show All <FontAwesomeIcon icon={faArrowDown}/> </button>
        </div>
      </div>
    </div>
  )
}

export default FeaturedProduct
