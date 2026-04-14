import { faCartPlus, faPesoSign } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

function ProductCard() {
  return (

    <div className="card bg-base-100 w-70 h-80 shadow-sm overflow-hidden group">
      <figure className="relative h-52 w-full overflow-hidden">
        <img
          src='https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp'
          alt=''
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title font-black">
          Sapatos ng masa
        </h2>
        <p className="text-sm text-gray-600 line-clamp-2">
          <FontAwesomeIcon icon={faPesoSign}/>1000
        </p>
        <p className="text-sm text-gray-600 line-clamp-2">
          Descriptions ..asdasidoaisdio
        </p>


        <div className="card-actions justify-end mt-4">
          <button className="btn btn-active btn-sm">Add <FontAwesomeIcon icon={faCartPlus}/></button>
           <button className="btn btn-primary btn-sm">Buy Now</button>
        </div>
      </div>
    </div>


  )
}

export default ProductCard
