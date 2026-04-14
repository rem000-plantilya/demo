import { faStore } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

function SellerCard() {
    return (
        // <div className="card bg-base-100 w-70 shadow-sm">
        //     <figure>
        //         <img
        //             src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
        //             alt="Shoes" 
        //             className='transition-transform duration-300 group-hover:scale-105'
        //             />
        //     </figure>
        //     <div className="card-body">
        //         <h1 className="card-title text-2xl"><FontAwesomeIcon icon={faStore} /> Remil E-Store</h1>
        //         <h2 className='font-normal'>Owner: Remil Riel</h2>
        //         <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
        //         <div className="card-actions justify-end">
        //             <button className="btn btn-primary">View Store</button>
        //         </div>
        //     </div>
        // </div>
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
                    <FontAwesomeIcon icon={faStore} /> Store Name
                </h2>
                <p className="text-sm text-gray-600 line-clamp-2">
                    Descriptions ..asdasidoaisdioasdasdasdasd ashdouahsidb iadugaishbvdyhibasihdbia biuabsidbias
                </p>
                <div className="rating rating-xs">
                    <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="1 star" />
                    <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="2 star" defaultChecked />
                    <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="3 star" />
                    <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="4 star" />
                    <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="5 star" />
                </div>

                <div className="card-actions justify-end mt-4">
                    <button className="btn btn-primary btn-sm"><FontAwesomeIcon icon={faStore} /> View Store</button>
                </div>
            </div>
        </div>

    )
}

export default SellerCard
