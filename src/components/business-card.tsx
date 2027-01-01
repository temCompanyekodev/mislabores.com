// src/components/business-card.tsx
import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, BadgeCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Business } from "@/lib/types";

export function BusinessCard({ business }: { business: Business }) {
  return (
    <Link
      href={`/negocios/${business.slug}`}
      className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <Card className="overflow-hidden border border-border bg-card py-0 gap-0 shadow-card transition-shadow duration-300 group-hover:shadow-card-hover">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={business.cover}
            alt={business.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <Badge
            variant={business.isOpen ? "default" : "secondary"}
            className="absolute left-3 top-3 font-medium"
          >
            {business.isOpen ? "Abierto" : "Cerrado"}
          </Badge>
        </div>

        <div className="space-y-2 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-1 text-base font-medium leading-tight">
              {business.name}
              {business.isVerified && (
                <BadgeCheck className="ml-1 -mt-0.5 inline-block size-4 text-primary" />
              )}
            </h3>
            {business.rating !== undefined && (
              <span className="flex shrink-0 items-center gap-1 text-sm text-muted-foreground">
                <Star className="size-3.5 fill-current" />
                {business.rating.toFixed(1)}
              </span>
            )}
          </div>

          <p className="text-sm text-muted-foreground">{business.category}</p>

          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-3.5" />
            {business.city}
          </p>
        </div>
      </Card>
    </Link>
  );
}