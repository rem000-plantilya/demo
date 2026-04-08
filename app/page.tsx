import Image from "next/image";
import Banner from "./components/banner/page";
import CategoriesSection from "./components/categories/page";
import FeaturedProducts from "./components/features/page";
import NearbySellers from "./components/sellers/page";
import { Suspense } from "react";

export default function Home() {
  return (
    <div>
      <Suspense fallback={<p>loading...</p>}>
        <Banner />
      </Suspense>
      <Suspense fallback={<p>loading...</p>}>
        <CategoriesSection />
      </Suspense>
      <Suspense fallback={<p>loading...</p>}>
        <FeaturedProducts />
      </Suspense>
      <Suspense fallback={<p>loading...</p>}>
        <NearbySellers />
      </Suspense>
    </div>
  );
}
