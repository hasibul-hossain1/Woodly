"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { EffectFade, Navigation, Pagination, Autoplay } from "swiper/modules";
import Image, { StaticImageData } from "next/image";

import hero1 from "@/assets/1.webp";
import hero2 from "@/assets/2.webp";
import hero3 from "@/assets/3.webp";
import PriButton from "./components/PriButton";

type heroSlide={
    id:number;
    title:string;
    subtitle:string;
    btnTxt:string;
    image:StaticImageData
}

const heroCollection:heroSlide[]=[
    {
        id:1,
        title:'Crafted with Passion',
        subtitle:'Discover premium wooden furniture that brings nature into your home.',
        btnTxt:'Explore Collection',
        image:hero1
    },
    {
        id:2,
        title:'Timeless Designs',
        subtitle:'Furniture that blends tradition and modern living effortlessly.',
        btnTxt:'Shop Now',
        image:hero2
    },
    {
        id:3,
        title:'Handcrafted Excellence',
        subtitle:'Each piece tells a story of craftsmanship and durability.',
        btnTxt:'Get Started',
        image:hero3
    }
]

export default function Hero() {
  return (
    <div className="relative w-full h-[80vh]">
      <Swiper
        spaceBetween={30}
        effect="fade"
        navigation
        autoplay={{ delay: 4000 }}
        rewind
        pagination={{ clickable: true }}
        modules={[EffectFade, Navigation, Pagination, Autoplay]}
        className="mySwiper h-full"
      >
        {heroCollection.map((item)=>(
            <SwiperSlide key={item.id} className="relative">
          <Image
            src={item.image}
            alt="Handmade Wooden Sofa"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white px-6">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              {item.title}
            </h2>
            <p className="max-w-xl mb-6">
                {item.subtitle}
            </p>
            <PriButton>{item.btnTxt}</PriButton>
          </div>
        </SwiperSlide>
        ))}

        
      </Swiper>
    </div>
  );
}
