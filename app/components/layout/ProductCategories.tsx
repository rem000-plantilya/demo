'use server'
import React from 'react';
import CategoryCard from '../card/CategoryCard';

import { categories } from '@/app/data/Categories';
import FrameMotion from '../motion/FrameMotion';
async function ProductCategories() {
  return (
    <>
      <div className="mx-4 md:mx-10 py-10">   {/* Better margin control */}
        <div className="max-w-7xl mx-auto">   {/* This is the key fix for Safari */}

          <h1 className="text-3xl pb-10 font-black text-center">
            <FrameMotion>
              Categories
            </FrameMotion>
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {
              categories.map((category) => <FrameMotion key={category.id}>
                <CategoryCard  category={category} />
              </FrameMotion>)
            }

            {/* Add more cards here */}
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductCategories;