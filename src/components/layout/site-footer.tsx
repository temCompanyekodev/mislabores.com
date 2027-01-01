// src/components/layout/site-footer.tsx
"use client";

import Link from "next/link";
import { Container } from "./container";
import { useData } from "@/context/data-context";

export function SiteFooter() {
  // ✅ Hook dentro del componente
  const { sectors } = useData();
  // Año calculado en cliente (es estable, no hay problema de hidratación
  // porque el footer se renderiza tras la hidratación)
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-secondary/30">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="text-sm font-medium">Mercado</p>
            <p className="mt-2 text-sm text-muted-foreground max-w-xs">
              Descubre negocios, productos y servicios en Guinea Ecuatorial.
            </p>
          </div>

          <div>
            <p className="text-sm font-medium">Sectores</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {sectors.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/sector/${s.slug}`}
                    className="transition-colors hover:text-foreground"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium">Plataforma</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/negocios" className="transition-colors hover:text-foreground">
                  Directorio
                </Link>
              </li>
              <li>
                <Link href="/mapa" className="transition-colors hover:text-foreground">
                  Mapa
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium">Ciudades</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Malabo", "Bata", "Ebebiyín", "Mongomo"].map((city) => (
                <Link
                  key={city}
                  href={`/negocios?ciudad=${city.toLowerCase()}`}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
                >
                  {city}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-10 text-xs text-muted-foreground">
          © {year} Mercado. Demo.
        </p>
      </Container>
    </footer>
  );
}