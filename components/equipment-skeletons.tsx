import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function EquipmentCardSkeleton() {
  return (
    <Card className="marketplace-equipment-card group gap-0 overflow-hidden rounded-2xl p-0 [&[data-slot=card]]:[gap:0] [&[data-slot=card]]:[padding:0] [&[data-slot=card]]:[border-color:#c4a5ff38] [&[data-slot=card]]:[background:radial-gradient(130%_80%_at_0%_0%,#a855f726,transparent_60%),radial-gradient(100%_90%_at_100%_100%,#c084fc1c,transparent_58%),linear-gradient(145deg,#27203de8_0%,#171421f2_58%,#111a24ed_100%)] [&[data-slot=card]]:[box-shadow:inset_0_1px_0_#ffffff12,0_14px_36px_#02061766] [&[data-slot=card]]:[backdrop-filter:blur(18px)_saturate(140%)] [&:hover]:[border-color:#bda4ff9c] [&:hover]:[box-shadow:inset_0_1px_0_#ffffff1b,0_20px_46px_#170e3280]">
      <Skeleton className="glass-skeleton h-44 w-full rounded-none sm:h-48 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />

      <CardContent className="space-y-3 p-4">
        <div className="space-y-2">
          <Skeleton className="glass-skeleton h-5 w-3/4 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
          <Skeleton className="glass-skeleton h-4 w-full [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
          <Skeleton className="glass-skeleton h-4 w-2/3 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
        </div>

        <div className="flex items-center justify-between gap-3">
          <Skeleton className="glass-skeleton h-4 w-2/5 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
          <Skeleton className="glass-skeleton h-4 w-1/4 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
        </div>

        <Skeleton className="glass-skeleton h-10 w-full rounded-xl [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
      </CardContent>
    </Card>
  )
}

export function EquipmentCardGridSkeleton({
  count = 6,
  className = "equipment-card-grid [&]:[display:grid] [&]:[grid-template-columns:repeat(2,minmax(0,1fr))] [&]:[align-items:start] [&]:[gap:18px] max-[680px]:[&]:[grid-template-columns:minmax(0,1fr)] max-[680px]:[&]:[gap:16px] min-[1200px]:[&]:[grid-template-columns:repeat(3,minmax(0,1fr))] min-[1200px]:[&]:[gap:16px]",
}: {
  count?: number
  className?: string
}) {
  return (
    <div className={className} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <EquipmentCardSkeleton key={index} />
      ))}
    </div>
  )
}

export function EquipmentDetailsSkeleton() {
  return (
    <section
      className="equipment-detail-page min-h-screen py-10 [&]:[background:transparent] [&_[data-slot=card]]:[border-color:#e0d8ff42] [&_[data-slot=card]]:[background:radial-gradient(120%_90%_at_0%_0%,#a56eff25,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f918,transparent_62%),linear-gradient(145deg,#302a49d9_0%,#1d1b32df_56%,#151b2bd9_100%)] [&_[data-slot=card]]:[box-shadow:inset_0_1px_0_#ffffff20,0_20px_52px_#05061170] [&_[data-slot=card]]:[backdrop-filter:blur(24px)_saturate(165%)] [&_.equipment-booking-card[data-slot=card]]:[border-color:#d6b7ff5c] [&_.equipment-booking-card[data-slot=card]]:[background:radial-gradient(125%_85%_at_0%_0%,#a56eff38,transparent_60%),radial-gradient(100%_90%_at_100%_100%,#e879f921,transparent_62%),linear-gradient(145deg,#302744ed,#19182ceF_60%,#171a2beF)] [&_.equipment-booking-card[data-slot=card]]:[box-shadow:inset_0_1px_0_#ffffff24,0_22px_58px_#05061180] [&_.equipment-detail-tile]:[border:1px_solid_#e0d8ff27] [&_.equipment-detail-tile]:[background:radial-gradient(110%_100%_at_0%_0%,#a56eff17,transparent_65%),linear-gradient(145deg,#28243cb8,#171a2bb8)] [&_.equipment-detail-tile]:[box-shadow:inset_0_1px_0_#ffffff0f] [&_.equipment-detail-tile]:[backdrop-filter:blur(16px)_saturate(145%)] [&_.equipment-booking-note]:[border:1px_solid_#e0d8ff27] [&_.equipment-booking-note]:[background:radial-gradient(110%_100%_at_0%_0%,#a56eff17,transparent_65%),linear-gradient(145deg,#28243cb8,#171a2bb8)] [&_.equipment-booking-note]:[box-shadow:inset_0_1px_0_#ffffff0f] [&_.equipment-booking-note]:[backdrop-filter:blur(16px)_saturate(145%)] [&_[data-slot=input]]:[border-color:#d8c6ff3b] [&_[data-slot=input]]:[background:#0f1020a8] [&_[data-slot=input]]:[box-shadow:inset_0_1px_0_#ffffff0a] [&_[data-slot=textarea]]:[border-color:#d8c6ff3b] [&_[data-slot=textarea]]:[background:#0f1020a8] [&_[data-slot=textarea]]:[box-shadow:inset_0_1px_0_#ffffff0a] [&_.equipment-request-button]:[border:1px_solid_#d5b5ff72] [&_.equipment-request-button]:[background:linear-gradient(110deg,#8b5cf6e8,#a855f7db_58%,#c05b9be0)] [&_.equipment-request-button]:[box-shadow:inset_0_1px_0_#ffffff32,0_8px_24px_#7545c54a] [&_.equipment-request-button]:[transition:filter_.2s,box-shadow_.2s] [&_.equipment-request-button:hover:not(:disabled)]:[filter:brightness(1.12)] [&_.equipment-request-button:hover:not(:disabled)]:[box-shadow:inset_0_1px_0_#ffffff38,0_10px_28px_#7545c56b]"
      aria-label="Loading equipment details"
      aria-busy="true"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          <div className="space-y-6 lg:col-span-2">
            <Card className="equipment-detail-main-card overflow-hidden rounded-2xl">
              <CardContent className="space-y-6 p-4 sm:p-6">
                <Skeleton className="glass-skeleton h-64 w-full rounded-xl sm:h-80 lg:h-[380px] [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />

                <div className="flex flex-wrap gap-2">
                  <Skeleton className="glass-skeleton h-7 w-28 rounded-full [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                  <Skeleton className="glass-skeleton h-7 w-24 rounded-full [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                  <Skeleton className="glass-skeleton h-7 w-32 rounded-full [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                </div>

                <div className="space-y-3">
                  <Skeleton className="glass-skeleton h-9 w-3/4 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                  <Skeleton className="glass-skeleton h-5 w-2/5 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                </div>

                <div className="border-t border-white/10" />

                <div className="space-y-3">
                  <Skeleton className="glass-skeleton h-6 w-40 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                  <Skeleton className="glass-skeleton h-4 w-full [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                  <Skeleton className="glass-skeleton h-4 w-full [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                  <Skeleton className="glass-skeleton h-4 w-4/5 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                </div>

                <div className="border-t border-white/10" />

                <div className="space-y-4">
                  <Skeleton className="glass-skeleton h-6 w-56 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                    {Array.from({ length: 5 }, (_, index) => (
                      <div
                        key={index}
                        className="equipment-detail-tile space-y-3 rounded-xl p-4"
                      >
                        <Skeleton className="glass-skeleton h-3 w-2/5 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                        <Skeleton className="glass-skeleton h-5 w-3/4 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/10" />

                <div className="space-y-4">
                  <Skeleton className="glass-skeleton h-6 w-44 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                  <div className="equipment-detail-tile flex items-center gap-3 rounded-xl p-4">
                    <Skeleton className="glass-skeleton h-12 w-12 shrink-0 rounded-full [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="glass-skeleton h-4 w-2/5 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                      <Skeleton className="glass-skeleton h-3 w-3/5 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="equipment-booking-card gap-5 overflow-hidden rounded-2xl p-5 sm:p-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-2">
                <Skeleton className="glass-skeleton h-8 w-32 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                <Skeleton className="glass-skeleton h-3 w-24 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
              </div>
              <Skeleton className="glass-skeleton h-7 w-24 rounded-full [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
            </div>

            <Skeleton className="glass-skeleton h-16 w-full rounded-xl [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />

            <div className="space-y-4">
              {Array.from({ length: 6 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <Skeleton className="glass-skeleton h-4 w-2/5 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                  <Skeleton className="glass-skeleton h-11 w-full rounded-lg [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
                </div>
              ))}
            </div>

            <div className="equipment-detail-tile space-y-3 rounded-xl p-4">
              <Skeleton className="glass-skeleton h-4 w-full [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
              <Skeleton className="glass-skeleton h-4 w-4/5 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
              <div className="border-t border-white/10" />
              <Skeleton className="glass-skeleton h-6 w-3/4 [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
            </div>

            <Skeleton className="glass-skeleton h-12 w-full rounded-xl [&[data-slot=skeleton]]:[background:linear-gradient(105deg,#ffffff08_8%,#a78bfa2e_34%,#e879f91b_52%,#ffffff08_76%)] [&[data-slot=skeleton]]:[background-size:220%_100%] [&[data-slot=skeleton]]:[animation:pulse_2s_cubic-bezier(0.4,_0,_0.6,_1)_infinite] motion-reduce:[&[data-slot=skeleton]]:[animation:none]" />
          </Card>
        </div>
      </div>
    </section>
  )
}
