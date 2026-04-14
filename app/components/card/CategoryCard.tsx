import React from 'react';
import { Category } from '@/app/data/Categories';

function CategoryCard({ category }: { category: Category }) {
  return (
    <div className="card bg-base-100 w-70 h-80 shadow-sm overflow-hidden group">
      <figure className="relative h-52 w-full overflow-hidden">
        <img
          src={category.imgUrl}
          alt={category.category}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title font-black">
          {category.category}
        </h2>
        <p className="text-sm text-gray-600 line-clamp-2">
          {category.description}
        </p>

        <div className="card-actions justify-end mt-4">
          <button className="btn btn-primary btn-sm">Browse</button>
        </div>
      </div>
    </div>
  );
}

export default CategoryCard;