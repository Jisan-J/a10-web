import { categories } from '@/data/market'
import { Suspense } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FaStar } from 'react-icons/fa'
import { FiArrowRight, FiChevronRight, FiClock, FiCreditCard, FiShield, FiTag } from 'react-icons/fi'
import type { IconType } from 'react-icons'
import { Action } from '@/components/action'
import { Heading } from '@/components/heading'
/* import { GearCards } from '@/components/gear-cards'z
 */import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { getHomePageEquipment } from '@/lib/api/equipments'
import { EquipmentDataType } from '@/lib/eqtype'
import EquipmentCard from './equipment-card'
import { EquipmentCardGridSkeleton } from './equipment-skeletons'

const benefits: [IconType, string, string][] = [[FiTag, 'Fair, upfront pricing', 'Compare rates and see what you’ll pay before you book.'], [FiShield, 'Verified equipment owners', 'Rent from owners whose listings have been reviewed.'], [FiClock, 'Flexible rental periods', 'Book by the day, week, or month to suit your project.'], [FiCreditCard, 'Secure checkout', 'A clear checkout with a full summary of your rental.']]
const reviews = [
  ['Maya R.', 'Site manager', 'Found the right excavator and had it on site the next morning. Much easier than calling around.'],
  ['Devon L.', 'Photographer', 'The camera kit was exactly as listed. I could take on a bigger shoot without buying new gear.'],
  ['Priya S.', 'Event producer', 'We booked the PA system for a weekend event. Clear pricing and a smooth handoff.'],
  ['Elliot M.', 'Small business owner', 'I only needed a generator for two days. Renting one nearby saved money and storage space.'],
]

function FeaturedEquipmentHeading() {
  return (
    <Heading
      label="READY TO RENT"
      title="Featured equipment"
      copy="Explore top picks from our equipment marketplace."
      action={
        <Action href="/equipment/">
          View all equipment
          <FiArrowRight size={17} className="shrink-0" aria-hidden="true" />
        </Action>
      }
    />
  )
}

async function FeaturedEquipmentSection() {
  const rentals: EquipmentDataType[] = await getHomePageEquipment()

  return (
    <section className="home-section [&]:[margin-top:32px] [&_.section-heading_h2]:[font-size:clamp(29px,2.65vw,38px)] max-[680px]:[&]:[margin-top:31px]">
      <FeaturedEquipmentHeading />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mt-8">
        {rentals.length > 0 ? (
          rentals.map((equipment) => (
            <EquipmentCard key={equipment._id} equipment={equipment} />
          ))
        ) : (
          <div className="col-span-full text-center py-16 rounded-2xl border border-white/10 bg-[#1B1628]/80">
            <p className="text-[#A1A1AA]">
              No featured equipment available right now.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

function FeaturedEquipmentSkeleton() {
  return (
    <section className="home-section [&]:[margin-top:32px] [&_.section-heading_h2]:[font-size:clamp(29px,2.65vw,38px)] max-[680px]:[&]:[margin-top:31px]" aria-busy="true">
      <FeaturedEquipmentHeading />
      <EquipmentCardGridSkeleton
        count={3}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mt-8"
      />
    </section>
  )
}

export function Home() {
  return <main className="shell main home [&]:[flex:1] [&]:[padding-block:43px_74px] [&.home]:[padding-top:26px] max-[680px]:[&]:[padding-block:28px_46px] max-[680px]:[&.home]:[padding-top:16px] [&]:[width:min(100%_-_96px,_1280px)] [&]:[margin-inline:auto] max-[900px]:[&]:[width:calc(100%_-_48px)] max-[680px]:[&]:[width:calc(100%_-_32px)]">
    <section className="hero [&]:[overflow:hidden] [&]:[isolation:isolate] [&]:[min-height:432px] [&]:[position:relative] [&]:[display:flex] [&]:[align-items:center] [&]:[border-radius:22px] [&]:[border:1px_solid_#d2c3ff58] [&]:[background:radial-gradient(ellipse_at_15%_12%,#8d56e64a,transparent_55%),#110e20] [&]:[box-shadow:inset_0_1px_0_#ffffff1a,0_22px_65px_#03040d80,0_0_70px_#7545c51f] [&_h1]:[margin:20px_0_16px] [&_h1]:[font-size:clamp(43px,5.05vw,76px)] [&_h1]:[font-weight:700] [&_h1]:[letter-spacing:-.077em] [&_h1]:[line-height:1.015] [&_.btn]:[min-height:48px] [&_.btn]:[padding-inline:18px] max-[1180px]:[&_h1]:[font-size:clamp(43px,5.8vw,69px)] max-[680px]:[&]:[min-height:460px] max-[680px]:[&]:[align-items:flex-end] max-[680px]:[&_h1]:[font-size:clamp(39px,9vw,60px)] max-[470px]:[&_.btn]:[padding-inline:12px]" aria-labelledby="hero-title">

      <div className="hero-art [&]:[position:absolute] [&]:[inset:0] [&]:[width:100%] [&]:[height:100%] [&_>_*]:[position:absolute] [&_>_*]:[inset:0] [&_>_*]:[width:100%] [&_>_*]:[height:100%] [&_img]:[object-fit:cover] [&_img]:[object-position:center] max-[680px]:[&_img]:[object-position:65%_top]">
        <Image src="/images/hero.webp" alt="Yellow excavator on a rocky jobsite at dusk" fill priority sizes="100vw" />
      </div>

      <div className="hero-shade [&]:[position:absolute] [&]:[inset:0] [&]:[width:100%] [&]:[height:100%] [&]:[background:linear-gradient(90deg,#100c1cf2_0%,#110c1ee0_22%,#150e22a8_40%,#160e2d17_66%,transparent_100%),linear-gradient(0deg,#0d09188c,transparent_39%)] max-[680px]:[&]:[background:linear-gradient(0deg,#120d20_4%,#120d20ec_33%,#120d207d_71%,#130e2222),linear-gradient(90deg,#120d206a,transparent)]" />
      <div className="hero-content [&]:[position:relative] [&]:[padding:46px_0_51px_53px] [&]:[max-width:760px] max-[900px]:[&]:[padding-left:31px] max-[680px]:[&]:[padding:85px_17px_25px] max-[680px]:[&]:[width:100%]">
        <p className="hero-kicker [&]:[display:flex] [&]:[width:fit-content] [&]:[align-items:center] [&]:[gap:8px] [&]:[font-weight:800] [&]:[font-size:14px] [&]:[letter-spacing:.105em] [&]:[line-height:1.3] [&]:[color:#cebaff] [&]:[padding:8px_12px] [&]:[border:1px_solid_#c6a8ff44] [&]:[border-radius:999px] [&]:[background:#30204f9e] [&_i]:[width:6px] [&_i]:[height:6px] [&_i]:[background:#d8a1ff] [&_i]:[border-radius:50%] [&_i]:[flex:none] [&_i]:[box-shadow:0_0_9px_#d8a1ff99] max-[680px]:[&]:[letter-spacing:.075em]">
          <i /> THE EQUIPMENT RENTAL MARKETPLACE</p>
        <h1 id="hero-title">The right gear.<br /><span className="bg-[linear-gradient(98deg,#bf9bff_2%,#a48efe_50%,#6e64f5_100%)] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">Right when you need it.</span></h1>
        <p className="hero-copy [&]:[max-width:420px] [&]:[color:#e1d9ee] [&]:[font-size:16px] [&]:[line-height:1.65] [&]:[margin-bottom:25px]">Rent professional equipment from trusted local owners. From job sites to creative shoots, get the gear to get it done.</p>
        <div className="flex gap-3 flex-wrap">
          <Action kind="primary" href="/equipment/">Explore equipment <FiArrowRight size={18} className="shrink-0" aria-hidden="true" />
          </Action>

        </div>
      </div>


      <div className="hero-caption [&]:[display:flex] [&]:[position:absolute] [&]:[align-items:center] [&]:[gap:10px] [&]:[right:22px] [&]:[bottom:22px] [&]:[padding:10px_14px_10px_10px] [&]:[border:1px_solid_#e1d6ff58] [&]:[background:#171a2bd1] [&]:[box-shadow:inset_0_1px_0_#ffffff1b,0_10px_30px_#03040d60] [&]:[backdrop-filter:blur(20px)_saturate(150%)] [&]:[border-radius:12px] [&]:[line-height:1.3] [&_strong]:[display:block] [&_small]:[display:block] [&_small]:[color:#c9c5d6] [&_small]:[font-size:14px] [&_small]:[margin-top:3px] max-[680px]:[&]:[display:none]">
        <span className="caption-icon [&]:[background:#38264f] [&]:[color:#e4b7ff] [&]:[padding:8px] [&]:[border-radius:8px]"><FiShield size={19} className="shrink-0" aria-hidden="true" /></span>
        <span><strong>Verified listings</strong><small>Rent with confidence</small></span>
      </div>
    </section>


    <section className="home-section [&]:[margin-top:32px] [&_.section-heading_h2]:[font-size:clamp(29px,2.65vw,38px)] max-[680px]:[&]:[margin-top:31px]">
      <div title="Browse by category" />
      <div className="category-grid [&]:[display:grid] [&]:[grid-template-columns:repeat(6,minmax(0,1fr))] [&]:[gap:12px] max-[900px]:[&]:[grid-template-columns:repeat(3,minmax(0,1fr))] max-[680px]:[&]:[grid-template-columns:repeat(2,minmax(0,1fr))] max-[680px]:[&]:[gap:8px]">
        {categories.map(([name, Icon]) => (
          <Button
            asChild
            key={name}
            variant="outline"
            className="glass category-card [&]:[min-height:79px] [&]:[padding:13px_12px] [&]:[display:flex] [&]:[align-items:center] [&]:[justify-content:flex-start] [&]:[text-align:left] [&]:[gap:9px] [&]:[font-weight:800] [&]:[line-height:1.25] [&_>_svg]:[margin-left:auto] [&_>_svg]:[color:#c0a9ef] [&:hover]:[border-color:#a27aeb] [&:hover]:[background:#302249] [&:nth-child(even)_.icon-tile]:[background:#35274e] [&:nth-child(even)_.icon-tile]:[color:#e2c5ff] [&:nth-child(even)_.icon-tile]:[border-color:#c49bff50] max-[1180px]:[&]:[flex-wrap:wrap] max-[1180px]:[&]:[gap:7px] max-[1180px]:[&_>_span:nth-child(2)]:[width:100%] max-[1180px]:[&_>_span:nth-child(2)]:[order:3] max-[900px]:[&_>_span:nth-child(2)]:[width:auto] max-[900px]:[&_>_span:nth-child(2)]:[order:0] max-[900px]:[&]:[min-height:72px] max-[680px]:[&]:[min-height:70px] max-[680px]:[&_>_svg]:[display:none] max-[680px]:[&_.icon-tile]:[width:34px] max-[680px]:[&_.icon-tile]:[height:34px] [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]"
          >
            <Link href={`/equipment?category=${encodeURIComponent(name)}`}>
              <span className="icon-tile [&]:[display:inline-grid] [&]:[place-items:center] [&]:[width:40px] [&]:[height:40px] [&]:[flex:none] [&]:[background:#382956] [&]:[color:#cfb8ff] [&]:[border:1px_solid_#b089ff45] [&]:[border-radius:9px]">
                <Icon size={23} className="shrink-0" aria-hidden="true" />
              </span>
              <span>{name}</span>
              <FiChevronRight
                size={15}
                className="shrink-0"
                aria-hidden="true"
              />
            </Link>
          </Button>
        ))}
      </div>
    </section>


    <section className='py-16'>
      <Suspense fallback={<FeaturedEquipmentSkeleton />}>
        <FeaturedEquipmentSection />
      </Suspense>
    </section>


    <section className="home-section flex flex-col md:flex-row justify-between items-center py-20 gap-20 md:gap-0 [&]:[margin-top:32px] [&_.section-heading_h2]:[font-size:clamp(29px,2.65vw,38px)] max-[680px]:[&]:[margin-top:31px]">
      <div>
        <Heading label="BUILT FOR YOUR NEXT PROJECT" title="" />
        <h2 className='text-6xl font-extrabold'>Why rent with GearGrid?</h2>

      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {benefits.map(([Icon, title, copy]) =>
          <Card className="glass info-card [&]:[padding:18px] [&_h3]:[margin:10px_0_5px] [&_h3]:[font-size:18px] [&_h3]:[font-weight:700] [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]" key={title}>
            <span className="icon-tile [&]:[display:inline-grid] [&]:[place-items:center] [&]:[width:40px] [&]:[height:40px] [&]:[flex:none] [&]:[background:#382956] [&]:[color:#cfb8ff] [&]:[border:1px_solid_#b089ff45] [&]:[border-radius:9px]"><Icon size={20} className="shrink-0" aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p className="muted [&]:[color:#b8b7cc]">{copy}</p></Card>)}
      </div>
    </section>


    <section className="home-section py-10 [&]:[margin-top:32px] [&_.section-heading_h2]:[font-size:clamp(29px,2.65vw,38px)] max-[680px]:[&]:[margin-top:31px]">
      <Heading label="CUSTOMER REVIEWS" title="Trusted by people who get things done" />
      <div className="info-grid [&]:[display:grid] [&]:[grid-template-columns:repeat(4,minmax(0,1fr))] [&]:[gap:15px] max-[900px]:[&]:[grid-template-columns:repeat(2,minmax(0,1fr))] max-[470px]:[&]:[grid-template-columns:minmax(0,1fr)]">{reviews.map(([name, job, quote]) => <Card className="glass info-card [&]:[padding:18px] [&_h3]:[margin:10px_0_5px] [&_h3]:[font-size:18px] [&_h3]:[font-weight:700] [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]" key={name}>
        <div className="stars flex gap-1 [&]:[color:#fac879]" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <FaStar key={i} size={14} className="shrink-0" aria-hidden="true" />)}
        </div>
        <p className="review [&]:[margin:11px_0_13px] [&]:[color:#e8e0f2]">“{quote}”</p>
        <h3>{name}</h3>
        <p className="muted [&]:[color:#b8b7cc]">{job}</p></Card>)}
      </div>
    </section>
  </main>
}
