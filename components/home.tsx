import Link from "next/link"
import { connection } from "next/server"

import EquipmentCard from "@/components/equipment-card"
import FeaturedCreators from "@/components/featured-creators"
import TrendingProducts from "@/components/trending-products"
import WhyChoosePixelMart from "@/components/why-choose-pixelmart"
import { getHomePageEquipment } from "@/lib/api/equipments"
import type { EquipmentDataType } from "@/lib/eqtype"
import HeroSection from "./hero-section"

export async function Home() {
  await connection()

  const equipment: EquipmentDataType[] = await getHomePageEquipment()

  return (
    <main className="shell main [&]:[margin-inline:auto] [&]:[width:min(100%_-_96px,_1280px)] [&]:[flex:1] [&]:[padding-block:38px_70px] max-[900px]:[&]:[width:calc(100%_-_48px)] max-[680px]:[&]:[width:calc(100%_-_32px)]">
      {/* Hero section */}
      {/* <section className="hero glass relative overflow-hidden rounded-3xl border p-7 sm:p-12">
        <div className="hero-shade absolute inset-0" aria-hidden="true" />

        <div className="hero-copy relative z-10 max-w-2xl">
          <p className="hero-kicker inline-flex rounded-full border px-3 py-1 text-sm font-semibold">
            GearGrid equipment rentals
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            The right equipment for your next project
          </h1>
          <p className="muted mt-4 max-w-xl text-lg">
            Browse approved equipment from local owners and book the rental
            period and quantity that work for you.
          </p>
          <Link className="btn primary mt-6" href="/equipment">
            Browse equipment
          </Link>
        </div>
      </section> */}
      
      <HeroSection></HeroSection>

      <section className="mt-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Available to rent</p>
            <h2 className="text-2xl font-bold">Recently listed equipment</h2>
          </div>
          <Link className="details-btn" href="/equipment">
            View all equipment
          </Link>
        </div>

        {equipment.length > 0 ? (
          <div className="gear-grid">
            {equipment.map((item) => (
              <EquipmentCard equipment={item} key={item._id} />
            ))}
          </div>
        ) : (
          <p className="glass rounded-2xl p-8 text-center">
            No approved equipment is available right now.
          </p>
        )}
      </section>

      <TrendingProducts />

      <FeaturedCreators />

      <WhyChoosePixelMart />
    </main>
  )
}
