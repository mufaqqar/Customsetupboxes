"use client";

import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { useCallback, useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Image from "next/image";
import type { GalleryImage } from "@/data/Products";

const fallbackImages = [
    "/images/gallery/1.jpg",
    "/images/gallery/2.jpg",
    "/images/gallery/3.jpg",
    "/images/gallery/4.jpg",
];

type ProductGalleryProps = {
    images?: string[];
    items?: GalleryImage[];
};

export default function ProductGallery({
    images,
    items,
}: ProductGalleryProps) {
    const gallery: GalleryImage[] =
        items && items.length > 0
            ? items
            : images && images.length > 0
              ? images.map((src) => ({ src, alt: "" }))
              : fallbackImages.map((src) => ({ src, alt: "" }));

    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: gallery.length > 1,
    });
    const [activeIndex, setActiveIndex] = useState(0);

    const goPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
    const goNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
    const goTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        const handler = (api: EmblaCarouselType) => setActiveIndex(api.selectedScrollSnap());
        emblaApi.on("select", handler);
        return () => {
            emblaApi.off("select", handler);
        };
    }, [emblaApi]);

    return (
        <div
            className="flex gap-4 h-fit overflow-hidden"
            onKeyDown={(event) => {
                if (gallery.length < 2) return;
                if (event.key === "ArrowLeft") goPrev();
                if (event.key === "ArrowRight") goNext();
            }}
            tabIndex={0}
            aria-label="Product image gallery"
        >
            <div className="md:w-1/5 flex flex-col gap-3 max-h-[526px] overscroll-y-auto">
                {gallery.map((image, index) => (
                    <button
                        type="button"
                        key={`${image.src}-${index}`}
                        onClick={() => goTo(index)}
                        aria-label={`View image ${index + 1}: ${image.alt || `feature ${index + 1}`}`}
                        aria-current={activeIndex === index}
                        className={`relative w-[75px] h-[94px] shrink-0 overflow-hidden rounded-md cursor-pointer border transition
              ${activeIndex === index ? "border-primary" : "border-transparent"}
            `}
                    >
                        <Image
                            src={image.src}
                            alt={image.alt || `thumbnail ${index + 1}`}
                            fill
                            sizes="75px"
                            className="object-cover"
                        />
                    </button>
                ))}
            </div>
            <div className="relative md:w-4/5 z-1">
                <div ref={emblaRef} className="embla">
                    <div className="embla__viewport overflow-hidden">
                        <div className="embla__container flex">
                            {gallery.map((image, index) => (
                                <div
                                    key={`${image.src}-${index}`}
                                    className="embla__slide relative min-w-full w-full aspect-square overflow-hidden rounded-lg bg-[#f5f5f5] shrink-0"
                                >
                                    <Image
                                        src={image.src}
                                        alt={image.alt || `feature ${index + 1}`}
                                        fill
                                        priority={index === 0}
                                        sizes="(max-width: 768px) 100vw, 40vw"
                                        className="object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {gallery.length > 1 && (
                    <>
                        <button
                            type="button"
                            onClick={goPrev}
                            aria-label="Previous image"
                            className="absolute top-1/2 -translate-y-1/2 left-4 bg-primary text-white w-[42px] h-[43px] rounded-full flex items-center justify-center hover:scale-110 transition"
                        >
                            <FaChevronLeft />
                        </button>

                        <button
                            type="button"
                            onClick={goNext}
                            aria-label="Next image"
                            className="absolute top-1/2 -translate-y-1/2 right-4 bg-primary text-white w-[42px] h-[43px] rounded-full flex items-center justify-center hover:scale-110 transition"
                        >
                            <FaChevronRight />
                        </button>

                        <span className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary">
                            {activeIndex + 1} / {gallery.length}
                        </span>
                    </>
                )}
            </div>
        </div>
    );
}
