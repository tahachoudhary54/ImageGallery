"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

const images = [
  {
    id: 1,
    src: "/image/Dhurandhar.jpg",
    title: "Dhurandhar",
    desc: "Best Movie",
  },
  {
    id: 2,
    src: "/image/Scenery(1).jpg",
    title: "Scenery(1)",
    desc: "Best Movie",
  },
  {
    id: 3,
    src: "/image/Scenery(2).jpg",
    title: "Scenery(2)",
    desc: "Best Movie",
  },
  {
    id: 4,
    src: "/image/Scenery(3).jpg",
    title: "Scenery(3)",
    desc: "Best Movie",
  },
  {
    id: 5,
    src: "/image/Scenery(4).jpg",
    title: "Scenery(4)",
    desc: "Best Movie",
  },
  {
    id: 6,
    src: "/image/Scenery(5).jpg",
    title: "Scenery(5)",
    desc: "Best Movie",
  },
  {
    id: 7,
    src: "/image/Scenery(6).jpg",
    title: "Scenery(6)",
    desc: "Best Movie",
  },
  {
    id: 8,
    src: "/image/Scenery(7).jpg",
    title: "Scenery(7)",
    desc: "Best Movie",
  },
  {
    id: 9,
    src: "/image/Scenery(8).jpg",
    title: "Scenery(8)",
    desc: "Best Movie",
  },
  {
    id: 10,
    src: "/image/BMW.jpg",
    title: "BMW",
    desc: "Best Car",
  },
];

export default function ImageGallery() {
  const router = useRouter();

  return (
    <div>
      <h1 className="flex justify-center items-center text-3xl">
        Optimized Image Gallery
      </h1>

      <p className="flex justify-center items-center">
        Images are Lazy loaded and optimized automatically
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
        {images.map((img, index) => (
          <div
            key={img.id}
            className="relative w-full h-60 cursor-pointer group overflow-hidden rounded-xl"
            onClick={() => router.push(`/image/${img.id}`)}
          >
            <Image
              src={img.src}
              alt={img.title}
              fill
              className="object-cover rounded-xl transition-transform duration-500 group-hover:scale-110"
              priority={index === 0}
            />

            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
              <h3 className="text-sm font-semibold text-white">
                {img.title}
              </h3>
              <p className="text-xs opacity-80 text-white">{img.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}