// 'use client'
// import { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import FrameMotion from '../motion/FrameMotion';
function Banner() {

  // const [currentSlide, setCurrentSlide] = useState(1);
  // const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // const totalSlides = 4;
  // const autoSlideInterval = 5000; // 5 seconds

  // const buttonRef = useRef(null);

  // const goToNextSlide = () => {
  //   const nextSlide = currentSlide === totalSlides ? 1 : currentSlide + 1;
  //   setCurrentSlide(nextSlide);
  //   // Update URL hash to trigger DaisyUI carousel
  //   window.location.hash = `#slide${nextSlide}`;
  // };

  // // Start auto sliding
  // useEffect(() => {
  //   intervalRef.current = setInterval(goToNextSlide, autoSlideInterval);

  //   // Cleanup interval on component unmount
  //   return () => {
  //     if (intervalRef.current) {
  //       clearInterval(intervalRef.current);
  //     }
  //   };
  // }, [currentSlide]); // Re-run when slide changes

  // // Optional: Pause auto-slide when user hovers over carousel
  // const handleMouseEnter = () => {
  //   if (intervalRef.current) {
  //     clearInterval(intervalRef.current);
  //   }
  // };

  // const handleMouseLeave = () => {
  //   intervalRef.current = setInterval(goToNextSlide, autoSlideInterval);
  // };


  const imgUrl = "https://www.qfeast.com/imret/qp/wzkVXM.jpg";
  //const imgUrl = "https://lh3.googleusercontent.com/d/17VTexr0mXvLTAfkBW6gD9nRUNWWSxIcA";
  return (
    <div className="m-0">
      <div className="carousel w-full">

        {/* Slide 1 */}
        <div id="slide1" className="carousel-item relative w-full min-h-[380px] md:min-h-[420px]" >
          <div className="w-full h-full bg-secondary flex flex-col items-center justify-center px-6 py-12 text-center"
            style={{ backgroundImage: `url(${imgUrl})` }}
          >
            <FrameMotion>
              <p className="text-2xl md:text-4xl text-secondary-content font-bold leading-tight">
                Selling Made Easier and Accessible.
              </p>

              <div className="mt-8 space-y-4 text-left max-w-lg">
                <p className="text-base md:text-lg text-secondary-content flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheck} className="text-xl mt-1 flex-shrink-0" />
                  Stop spending your day reposting.
                </p>
                <p className="text-base md:text-lg text-secondary-content flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheck} className="text-xl mt-1 flex-shrink-0" />
                  One post is all it takes to connect with buyers.
                </p>
                <p className="text-base md:text-lg text-secondary-content flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheck} className="text-xl mt-1 flex-shrink-0" />
                  Quality and equal rights for every seller.
                </p>
              </div>
            </FrameMotion>
          </div>

          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between z-10">
            <a href="#slide4" className="btn btn-circle btn-sm md:btn-md">❮</a>
            <a href="#slide2" className="btn btn-circle btn-sm md:btn-md">❯</a>
          </div>
        </div>

        {/* Slide 2 */}
        <div id="slide2" className="carousel-item relative w-full min-h-[380px] md:min-h-[420px]">
          <div className="w-full h-full bg-info flex items-center justify-center px-6 py-12 text-center">
            <p className="text-2xl md:text-4xl text-info-content font-bold leading-tight max-w-2xl">
              Open slot. Contact Us.
            </p>
          </div>

          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between z-10">
            <a href="#slide1" className="btn btn-circle btn-sm md:btn-md">❮</a>
            <a href="#slide3" className="btn btn-circle btn-sm md:btn-md">❯</a>
          </div>
        </div>

        {/* Slide 3 & 4 (Add your content similarly) */}
        <div id="slide3" className="carousel-item relative w-full min-h-[380px] md:min-h-[420px]">
          <div className="w-full h-full bg-primary flex items-center justify-center px-6">
            <p className="text-3xl md:text-5xl text-primary-content font-bold text-center">
              Open slot. Contact Us.
            </p>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between z-10">
            <a href="#slide2" className="btn btn-circle btn-sm md:btn-md">❮</a>
            <a href="#slide4" className="btn btn-circle btn-sm md:btn-md">❯</a>
          </div>
        </div>

        <div id="slide4" className="carousel-item relative w-full min-h-[380px] md:min-h-[420px]">
          <div className="w-full h-full bg-primary flex items-center justify-center px-6">
            <p className="text-3xl md:text-5xl text-primary-content font-bold text-center">
              Open slot. Contact Us.
            </p>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between z-10">
            <a href="#slide3" className="btn btn-circle btn-sm md:btn-md">❮</a>
            <a href="#slide1" className="btn btn-circle btn-sm md:btn-md">❯</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Banner;