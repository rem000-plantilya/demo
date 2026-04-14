import Image from "next/image";
import Nav from "./components/layout/Nav";
import Banner from "./components/layout/Banner";
import { Suspense } from "react";
import ProductCategories from "./components/layout/ProductCategories";
import FeaturedProduct from "./components/layout/FeaturedProduct";
import { headers } from "next/headers";
import FeaturedSellers from "./components/layout/FeaturedSellers";
import FrameMotion from "./components/motion/FrameMotion";
import GlobalLoader from "./loading";
export default async function Home() {
  const isMobile = (await headers()).get('x-is-mobile');
  return (
    <>
      {/* <GlobalLoader /> */}
      <Suspense>
        <Nav />
      </Suspense>

      <Suspense>
        <Banner />
      </Suspense>
      <div className="p-5 text-center content-center text-4xl font-black">
        <FrameMotion>
          Discover Products
        </FrameMotion>

      </div>
      <Suspense>
        <ProductCategories />
      </Suspense>
      <Suspense>
        <FeaturedProduct />
      </Suspense>

      <Suspense>
        <FeaturedSellers />
      </Suspense>

      {
        isMobile ? <div className="mb-20"></div> : <></>
      }

    </>
  );
}
