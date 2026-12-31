
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Layers3,
  Download,
  ShieldCheck,
  Sparkles,
  FileCode2,
  Palette,
  CloudDownload,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden rounded-2xl bg-[#FAFAFF] px-5 py-20 sm:px-8 md:py-24 lg:px-12 lg:py-10">

      {/* Background */}
      <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[500px] w-[500px] rounded-full bg-purple-200/40 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[400px] w-[400px] rounded-full bg-blue-200/30 blur-[100px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">

        {/* Left Content */}
        <div className="max-w-2xl text-center lg:text-left">

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-200/70 bg-white/80 px-4 py-2 shadow-sm">
            <Sparkles className="h-4 w-4 text-purple-600" />
            <span className="text-sm font-semibold text-purple-700">
              The Future of Digital Shopping
            </span>
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.13] tracking-[-0.04em] text-[#17152D] sm:text-5xl md:text-6xl lg:text-[68px]">
            Everything You Need,
            <span className="mt-2 block text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-500">
              All Things Digital.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-slate-500 sm:text-lg lg:mx-0">
            Discover a world of premium digital resources.
            Find creative assets, powerful tools, and
            everything you need to turn your ideas into reality.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">

            <Button
              asChild
              size="lg"
              className="h-13 w-full rounded-xl bg-violet-600 px-7 text-base font-semibold shadow-lg shadow-violet-200 transition-all hover:-translate-y-0.5 hover:bg-violet-700 sm:w-auto"
            >
              <Link href="/equipment">
                Explore Marketplace
                <ArrowUpRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>

           

          </div>

          {/* Bottom Features */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 border-t border-slate-200/80 pt-7 lg:justify-start">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-500" />
              <span className="text-sm font-medium text-slate-600">
                Secure Checkout
              </span>
            </div>

            <div className="flex items-center gap-2">
              <CloudDownload className="h-5 w-5 text-violet-600" />
              <span className="text-sm font-medium text-slate-600">
                Instant Access
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-500" />
              <span className="text-sm font-medium text-slate-600">
                Easy to Use
              </span>
            </div>
          </div>
        </div>

        {/* Right Illustration */}
        <div className="relative mx-auto flex w-full max-w-[520px] items-center justify-center">

          {/* Decorative Circle */}
          <div className="absolute h-[320px] w-[320px] rounded-full bg-gradient-to-br from-violet-200 via-purple-100 to-blue-100 sm:h-[420px] sm:w-[420px]" />

          <div className="absolute h-[260px] w-[260px] rounded-full border border-white/80 sm:h-[350px] sm:w-[350px]" />

          {/* Main Illustration */}
          <div className="relative z-10 flex h-[350px] w-full items-center justify-center sm:h-[440px]">

            {/* Main Glass Card */}
            <div className="relative flex h-[270px] w-[270px] flex-col items-center justify-center rounded-[42px] border border-white/80 bg-white/70 shadow-[0_25px_80px_-20px_rgba(109,40,217,0.25)] backdrop-blur-xl sm:h-[330px] sm:w-[330px]">

              <div className="relative flex h-32 w-32 items-center justify-center rounded-[35px] bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 shadow-xl shadow-purple-300/50 sm:h-40 sm:w-40">
                <Layers3 className="h-16 w-16 text-white sm:h-20 sm:w-20" strokeWidth={1.4} />

                <div className="absolute -right-3 -top-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-white bg-white shadow-lg">
                  <Sparkles className="h-5 w-5 text-purple-600" />
                </div>
              </div>

              <h2 className="mt-7 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Digital Universe
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Everything in one place.
              </p>

              {/* Decorative Dots */}
              <div className="mt-5 flex gap-1.5">
                <span className="h-1.5 w-6 rounded-full bg-violet-600" />
                <span className="h-1.5 w-2 rounded-full bg-violet-200" />
                <span className="h-1.5 w-2 rounded-full bg-violet-200" />
              </div>
            </div>

            {/* Floating Icon 1 */}
            <div className="absolute left-0 top-12 flex h-16 w-16 rotate-[-10deg] items-center justify-center rounded-2xl border border-white bg-white shadow-xl shadow-purple-100 sm:left-2 sm:h-20 sm:w-20">
              <FileCode2 className="h-8 w-8 text-blue-500 sm:h-9 sm:w-9" />
            </div>

            {/* Floating Icon 2 */}
            <div className="absolute right-0 top-16 flex h-16 w-16 rotate-[10deg] items-center justify-center rounded-2xl border border-white bg-white shadow-xl shadow-purple-100 sm:right-0 sm:h-20 sm:w-20">
              <Palette className="h-8 w-8 text-pink-500 sm:h-9 sm:w-9" />
            </div>

            {/* Floating Icon 3 */}
            <div className="absolute bottom-8 left-4 flex h-16 w-16 rotate-[8deg] items-center justify-center rounded-2xl border border-white bg-white shadow-xl shadow-purple-100 sm:bottom-10 sm:left-4 sm:h-20 sm:w-20">
              <Download className="h-8 w-8 text-emerald-500 sm:h-9 sm:w-9" />
            </div>

            {/* Floating Icon 4 */}
            <div className="absolute bottom-5 right-3 flex h-16 w-16 rotate-[-8deg] items-center justify-center rounded-2xl border border-white bg-white shadow-xl shadow-purple-100 sm:bottom-8 sm:right-2 sm:h-20 sm:w-20">
              <Zap className="h-8 w-8 text-amber-500 sm:h-9 sm:w-9" />
            </div>

            {/* Small Decorative Elements */}
            <div className="absolute left-20 top-2 h-3 w-3 rounded-full bg-purple-400 sm:left-24" />
            <div className="absolute bottom-12 right-16 h-4 w-4 rounded-full bg-blue-300 sm:right-20" />

          </div>

          {/* Bottom Floating Badge */}
          <div className="absolute bottom-0 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-2xl border border-white bg-white px-5 py-3 shadow-xl shadow-purple-100 sm:bottom-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50">
              <ShieldCheck className="h-5 w-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">
                Safe & Secure
              </p>
              <p className="text-[11px] text-slate-500">
                Shop with confidence
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
