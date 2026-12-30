
import Image from "next/image";
import Link from "next/link";

import { EquipmentDataType } from "@/lib/eqtype";

import { EquipmentBackButton } from "@/components/equipment-back-button";
import { EquipmentBookingPanel } from "@/components/equipment-booking-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import {
    MapPin,
    Mail,
    Phone,
    ShieldCheck,
    ArrowRight,
} from "lucide-react";

const EquipmentDetails = async ({
    equipment,
}: {
    equipment: EquipmentDataType;
}) => {
    const isAvailable = equipment.status === "approved";

    return (
        <section className="equipment-detail-page min-h-screen py-10 [&]:[background:transparent] [&_[data-slot=card]]:[border-color:#e0d8ff42] [&_[data-slot=card]]:[background:radial-gradient(120%_90%_at_0%_0%,#a56eff25,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f918,transparent_62%),linear-gradient(145deg,#302a49d9_0%,#1d1b32df_56%,#151b2bd9_100%)] [&_[data-slot=card]]:[box-shadow:inset_0_1px_0_#ffffff20,0_20px_52px_#05061170] [&_[data-slot=card]]:[backdrop-filter:blur(24px)_saturate(165%)] [&_.equipment-booking-card[data-slot=card]]:[border-color:#d6b7ff5c] [&_.equipment-booking-card[data-slot=card]]:[background:radial-gradient(125%_85%_at_0%_0%,#a56eff38,transparent_60%),radial-gradient(100%_90%_at_100%_100%,#e879f921,transparent_62%),linear-gradient(145deg,#302744ed,#19182ceF_60%,#171a2beF)] [&_.equipment-booking-card[data-slot=card]]:[box-shadow:inset_0_1px_0_#ffffff24,0_22px_58px_#05061180] [&_.equipment-detail-tile]:[border:1px_solid_#e0d8ff27] [&_.equipment-detail-tile]:[background:radial-gradient(110%_100%_at_0%_0%,#a56eff17,transparent_65%),linear-gradient(145deg,#28243cb8,#171a2bb8)] [&_.equipment-detail-tile]:[box-shadow:inset_0_1px_0_#ffffff0f] [&_.equipment-detail-tile]:[backdrop-filter:blur(16px)_saturate(145%)] [&_.equipment-booking-note]:[border:1px_solid_#e0d8ff27] [&_.equipment-booking-note]:[background:radial-gradient(110%_100%_at_0%_0%,#a56eff17,transparent_65%),linear-gradient(145deg,#28243cb8,#171a2bb8)] [&_.equipment-booking-note]:[box-shadow:inset_0_1px_0_#ffffff0f] [&_.equipment-booking-note]:[backdrop-filter:blur(16px)_saturate(145%)] [&_[data-slot=input]]:[border-color:#d8c6ff3b] [&_[data-slot=input]]:[background:#0f1020a8] [&_[data-slot=input]]:[box-shadow:inset_0_1px_0_#ffffff0a] [&_[data-slot=textarea]]:[border-color:#d8c6ff3b] [&_[data-slot=textarea]]:[background:#0f1020a8] [&_[data-slot=textarea]]:[box-shadow:inset_0_1px_0_#ffffff0a] [&_.equipment-request-button]:[border:1px_solid_#d5b5ff72] [&_.equipment-request-button]:[background:linear-gradient(110deg,#8b5cf6e8,#a855f7db_58%,#c05b9be0)] [&_.equipment-request-button]:[box-shadow:inset_0_1px_0_#ffffff32,0_8px_24px_#7545c54a] [&_.equipment-request-button]:[transition:filter_.2s,box-shadow_.2s] [&_.equipment-request-button:hover:not(:disabled)]:[filter:brightness(1.12)] [&_.equipment-request-button:hover:not(:disabled)]:[box-shadow:inset_0_1px_0_#ffffff38,0_10px_28px_#7545c56b]">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="mb-6">
                    <EquipmentBackButton />
                </div>

                <div className="flex justify-center">

                    {/* LEFT SIDE - EQUIPMENT DETAILS */}

                    {/* Main Equipment Card */}
                    <Card className="w-full grid grid-cols-1 md:grid-cols-2 equipment-detail-main overflow-hidden rounded-2xl">
   {/* Equipment Image */}



                        <CardContent>
                            <div className="equipment-detail-image relative w-full h-64 sm:h-80 lg:h-[380px] overflow-hidden rounded-xl bg-[#272044]">

                                {equipment.previewImages[0] && (
                                    <Image
                                        src={equipment.previewImages[0]}
                                        alt={equipment.name}
                                        fill
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 66vw"
                                        className="object-cover"
                                    />
                                )}

                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                            </div>
                        </CardContent>
                        <CardContent className="p-4 sm:p-6 space-y-6">
                         

                            {/* Category and Status */}
                            <div className="flex flex-wrap items-center gap-2">

                                <Badge className="bg-purple-500/10 text-purple-300 border border-purple-400/20">
                                    {equipment.category}
                                </Badge>

                                <Badge className={
                                    isAvailable
                                        ? "bg-emerald-500/10 text-emerald-300 border border-emerald-400/20"
                                        : "bg-amber-500/10 text-amber-300 border border-amber-400/20"
                                }>
                                    {isAvailable ? "Available" : equipment.status}
                                </Badge>

                                <Badge className="bg-[#a855f7]/10 text-[#e9d5ff] border border-[#d8b4fe]/20">
                                    {equipment.fileType} Rental
                                </Badge>

                            </div>


                            {/* Equipment Name */}
                            <div className="space-y-2">

                                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
                                    {equipment.name}
                                </h1>

                            </div>


                            {/* Specifications */}
                            <div className="space-y-4">

                                <h2 className="text-lg font-bold text-white">
                                    Equipment Specifications
                                </h2>

                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">

                                    {/* Category */}
                                    <div className="equipment-detail-tile rounded-xl p-4 space-y-2">
                                        <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                                            Category
                                        </p>

                                        <p className="text-sm font-semibold text-white">
                                            {equipment.category}
                                        </p>

                                        <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                                            Product Type
                                        </p>

                                        <p className="text-sm font-semibold text-white">
                                            {equipment.fileType}
                                        </p>
                                        <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                                            Rating
                                        </p>

                                        <p className="text-sm font-semibold text-white">
                                            {equipment?.rating}
                                        </p>

                                    </div>

                                    {/* Rental Price */}
                                    <div className="rounded-xl p-4 ">
                                        <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                                            Product Rate
                                        </p>

                                        <div className="text-2xl font-extrabold ">
                                            ${equipment?.price}
                                            <div className="w-full flex justify-center  my-5">

                                                <Button className="w-full font-extrabold text-white!">Buy</Button>
                                            </div>
                                        </div>
                                    </div>


                                    {/* Rental Type */}



                                    {/* Location */}


                                </div>

                            </div>


                            <div className="border-t border-white/10" />


                            {/* Owner Information */}
                            <div className="space-y-4">

                                <h2 className="text-lg font-bold text-white">
                                    Owner Information
                                </h2>

                                <div className="equipment-detail-tile flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl p-4">

                                    <div className="flex items-center gap-3 min-w-0">

                                        <div className="relative w-12 h-12 rounded-full overflow-hidden border border-purple-400/30 shrink-0">
                                            <Image
                                                src={equipment?.seller?.image}
                                                alt={equipment?.seller?.name}
                                                fill
                                                sizes="48px"
                                                className="object-cover"
                                            />
                                        </div>

                                        <div className="min-w-0 space-y-1">

                                            <p className="font-bold text-white truncate">
                                                {equipment?.seller?.name}
                                            </p>

                                            <p className="text-xs text-[#A1A1AA] flex items-center gap-1.5 truncate">
                                                <Mail size={13} />
                                                {equipment?.seller?.email}
                                            </p>
                                        </div>

                                    </div>

                                    <div className="flex w-full flex-col items-start gap-2 sm:w-auto sm:items-end">
                                        <Badge className="bg-purple-500/10 text-purple-300 border border-purple-400/20 w-fit">
                                            <ShieldCheck size={13} className="mr-1" />
                                            Product Owner
                                        </Badge>

                                        <Button
                                            asChild
                                            size="sm"
                                            className="equipment-request-button rounded-lg text-white"
                                        >
                                            <Link
                                                href={`/equipment?email=${encodeURIComponent(equipment?.seller?.email)}&ownerName=${encodeURIComponent(equipment?.seller?.name)}`}
                                            >
                                                View all equipment
                                                <ArrowRight size={15} className="ml-1" />
                                            </Link>
                                        </Button>
                                    </div>

                                </div>

                            </div>


                        </CardContent>

                    </Card>




                    {/* RIGHT SIDE - RENTAL BOOKING */}
                    {/*    <div className="lg:col-span-1">
                        <EquipmentBookingPanel
                            equipment={equipment}
                        />
                    </div>
 */}
                </div>

            </div>

        </section>
    );
};

export default EquipmentDetails;
