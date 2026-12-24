"use client";

import Slider from "react-slick";
import { useCallback, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import ProductBox from "./ProductBox";
import type { Product } from "@/data/Products";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

type ArrowProps = {
  onClick: () => void;
};

const CustomPrevArrow = ({ onClick }: ArrowProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Previous"
    className="w-9 h-9 rounded-full bg-white border border-[#e2e6ea] flex items-center justify-center text-[#9ca3af] hover:text-primary hover:border-primary transition"
  >
    <FaChevronLeft size={12} />
  </button>
);

const CustomNextArrow = ({ onClick }: ArrowProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Next"
    className="w-9 h-9 rounded-full bg-white border border-[#e2e6ea] flex items-center justify-center text-primary hover:border-primary transition"
  >
    <FaChevronRight size={12} />
  </button>
);

type ProductCarouselProps = {
  items: Product[];
};

export default function ProductCarousel({ items }: ProductCarouselProps) {
  const sliderRef = useRef<any>(null);

  const goPrev = useCallback(() => {
    sliderRef.current?.slickPrev();
  }, []);
  const goNext = useCallback(() => {
    sliderRef.current?.slickNext();
  }, []);

  return (
    <div className="related-slider -mx-2.5 relative">
      <Slider
        ref={sliderRef}
        dots={false}
        arrows={false}
        infinite={items.length > 4}
        speed={500}
        slidesToShow={4}
        slidesToScroll={1}
        responsive={[
          {
            breakpoint: 1024,
            settings: { slidesToShow: 3, slidesToScroll: 1 },
          },
          {
            breakpoint: 640,
            settings: { slidesToShow: 2, slidesToScroll: 1 },
          },
        ]}
      >
        {items.map((item) => (
          <div
            key={item.slug}
            className="px-2.5 shrink-0 w-full sm:w-[33.33%] lg:w-[25%]"
          >
            <div className="bg-white rounded-[10px] border border-[#e2e6ea] overflow-hidden shadow-[0_1px_8px_rgb(0,0,0,.04)] hover:shadow-[0_6px_20px_rgb(0,0,0,.08)] transition-all duration-200 h-full">
              <ProductBox product={item} view="grid" />
            </div>
          </div>
        ))}
      </Slider>

      {items.length > 4 && (
        <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-between px-2 z-10">
          <CustomPrevArrow onClick={goPrev} />
          <CustomNextArrow onClick={goNext} />
        </div>
      )}
    </div>
  );
}
