// src/components/ui/business-carousel.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { Star, BadgeCheck, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode } from "swiper/modules";
import { Business } from "@/lib/types";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/free-mode";

export function BusinessCarousel({ items }: { items: Business[] }) {
  if (items.length === 0) {
    return <div className="py-10 text-center text-muted-foreground">No hay negocios disponibles.</div>;
  }

  return (
    <Swiper
      modules={[Navigation, FreeMode]}
      spaceBetween={16}
      slidesPerView={1.2}
      freeMode={true}
      breakpoints={{
        640: { slidesPerView: 2.2 },
        768: { slidesPerView: 2.5 },
        1024: { slidesPerView: 3.2 },
        1280: { slidesPerView: 4 },
      }}
      className="w-full !pb-4"
    >
      {items.map((biz) => (
        <SwiperSlide key={biz.slug}>
          <Link href={`/negocios/${biz.slug}`} className="group block h-full">
            <Card className="overflow-hidden border border-border/50 bg-card p-0 shadow-sm transition-all hover:shadow-md h-full rounded-2xl">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={biz.cover}
                  alt={biz.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3 flex gap-2">
                  <Badge variant="secondary" className="bg-background/90 backdrop-blur-md rounded-lg">
                    {biz.category}
                  </Badge>
                  {biz.isOpen ? (
                    <Badge className="bg-green-500/90 hover:bg-green-500 text-white border-0 backdrop-blur-md rounded-lg">Abierto</Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-background/90 backdrop-blur-md text-muted-foreground rounded-lg">Cerrado</Badge>
                  )}
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-semibold line-clamp-1 flex items-center gap-1.5">
                    {biz.name}
                    {biz.isVerified && <BadgeCheck className="size-4 text-primary shrink-0" />}
                  </h3>
                  {biz.rating && (
                    <div className="flex items-center gap-1 text-sm font-medium">
                      <Star className="size-3.5 fill-primary text-primary" /> {biz.rating}
                    </div>
                  )}
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="size-3" /> {biz.city}
                  </span>
                </div>
              </div>
            </Card>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}