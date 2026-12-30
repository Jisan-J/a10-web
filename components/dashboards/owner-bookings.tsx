
"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import { BookingDataType } from "@/lib/eqtype";

type Props = {
    bookings: BookingDataType[];
};

export default function OwnerBookings({ bookings }: Props) {

    // কোন category select করা হয়েছে সেটা রাখবে
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);


    // সব booking থেকে category বের করব
    const categories = bookings.reduce((acc, booking) => {

        const category = booking?.equipmentCategory || "Other";

        const existingCategory = acc.find(
            (item) => item?.name === category
        );

        if (existingCategory) {
            existingCategory.count = existingCategory.count + 1;
        } else {
            acc.push({
                name: category,
                count: 1,
            });
        }

        return acc;

    }, [] as { name: string; count: number }[]);


    const categoryBookings = bookings.filter(
        (booking) =>
            (booking?.equipmentCategory || "Other") === selectedCategory
    );



    if (bookings.length === 0) {
        return (
            <div className="glass rounded-2xl py-16 text-center [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">
                <p className="text-[#A1A1AA]">
                    No customer bookings found.
                </p>
            </div>
        );
    }


    return (
        <div className="space-y-5">


            {/* STEP 1: CATEGORY TABLE */}

            {!selectedCategory && (

                <div className="space-y-5">

                    <div>
                        <h2 className="text-xl font-bold text-white">
                            Customer Bookings
                        </h2>

                        <p className="mt-2 text-sm text-[#A1A1AA]">
                            Select a category to see its customers.
                        </p>
                    </div>


                    <div className="glass overflow-x-auto rounded-2xl [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">

                        <Table>

                            <TableHeader>
                                <TableRow className="border-white/10 hover:bg-transparent">

                                    <TableHead className="text-[#A1A1AA]">
                                        Category
                                    </TableHead>

                                    <TableHead className="text-center text-[#A1A1AA]">
                                        Total Bookings
                                    </TableHead>

                                    <TableHead className="text-right text-[#A1A1AA]">
                                        Action
                                    </TableHead>

                                </TableRow>
                            </TableHeader>


                            <TableBody>

                                {categories.map((category, index) => (

                                    <TableRow
                                        key={category?.name ?? `category-${index}`}
                                        onClick={() => setSelectedCategory(category?.name ?? "Other")}
                                        className="cursor-pointer border-white/10 hover:bg-white/5"
                                    >

                                        <TableCell>
                                            <div className="flex items-center gap-3">



                                                <span className="font-semibold text-white">
                                                    {category?.name || "Other"}
                                                </span>

                                            </div>
                                        </TableCell>


                                        <TableCell className="text-center">
                                            <Badge className="border border-[#d8b4fe]/30 bg-[#a855f7]/10 text-[#e9d5ff]">
                                                {category?.count ?? 0}
                                            </Badge>
                                        </TableCell>


                                        <TableCell className="text-right">

                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setSelectedCategory(category?.name ?? "Other");
                                                }}
                                                className="border-white/15 bg-white/5 text-white hover:bg-purple-600 hover:text-white"
                                            >
                                                View
                                            </Button>

                                        </TableCell>

                                    </TableRow>

                                ))}

                            </TableBody>

                        </Table>

                    </div>

                </div>

            )}


            {/* STEP 2: CUSTOMER BOOKING TABLE */}

            {selectedCategory && (

                <div className="space-y-5">

                    {/* Back button */}

                    <div className="flex flex-wrap items-center gap-3">

                        <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setSelectedCategory(null)}
                            className="border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                        >
                            <ArrowLeft size={16} className="mr-2" />
                            Back to Categories
                        </Button>

                        <div>
                            <h2 className="text-xl font-bold text-white">
                                {selectedCategory}
                            </h2>

                            <p className="text-sm text-[#A1A1AA]">
                                {categoryBookings.length} bookings found
                            </p>
                        </div>

                    </div>


                    {/* Customer table */}

                    <div className="glass overflow-x-auto rounded-2xl [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">

                        <Table>

                            <TableHeader>
                                <TableRow className="border-white/10 hover:bg-transparent">

                                    <TableHead className="text-[#A1A1AA]">
                                        Equipment
                                    </TableHead>

                                    <TableHead className="text-[#A1A1AA]">
                                        Customer
                                    </TableHead>

                                    <TableHead className="text-[#A1A1AA]">
                                        Purchase / Rental Date
                                    </TableHead>

                                    <TableHead className="text-[#A1A1AA]">
                                        Total Price
                                    </TableHead>

                                </TableRow>
                            </TableHeader>


                            <TableBody>

                                {categoryBookings.map((booking, index) => (

                                    <TableRow
                                        key={booking?._id ?? `booking-${index}`}
                                        className="border-white/10 hover:bg-white/5"
                                    >

                                        {/* Equipment */}

                                        <TableCell>

                                            <div className="flex items-center gap-3">

                                                <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-lg">

                                                    <Image
                                                        src={booking?.equipmentImage || "/images/gear-0.webp"}
                                                        alt={booking?.equipmentName || "Equipment"}
                                                        fill
                                                        sizes="56px"
                                                        className="object-cover"
                                                    />

                                                </div>

                                                <span className="font-medium text-white">
                                                    {booking?.equipmentName || "Equipment"}
                                                </span>

                                            </div>

                                        </TableCell>


                                        {/* Customer */}

                                        <TableCell>

                                            <div className="flex items-center gap-3">

                                                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-purple-500/20 text-purple-300">

                                                    {booking?.customer?.image || booking?.customerImage ? (

                                                        <Image
                                                            src={booking?.customer?.image || booking?.customerImage || "/images/gear-0.webp"}
                                                            alt={booking?.customer?.name || booking?.customerName || "Customer"}
                                                            fill
                                                            sizes="40px"
                                                            className="object-cover"
                                                        />

                                                    ) : (

                                                        <span className="font-semibold">
                                                            {(booking?.customer?.name || booking?.customerName)?.charAt(0) || "U"}
                                                        </span>

                                                    )}

                                                </div>


                                                <div className="min-w-0">

                                                    <p className="font-medium text-white">
                                                        {booking?.customer?.name || booking?.customerName || "Unknown"}
                                                    </p>

                                                    <p className="max-w-[180px] truncate text-xs text-[#A1A1AA]">
                                                        {booking?.customer?.email || booking?.customerEmail || "No email"}
                                                    </p>

                                                </div>

                                            </div>

                                        </TableCell>


                                        {/* Purchase or rental date */}

                                        <TableCell>

                                            {booking?.purchaseDate ? (
                                                <div className="text-sm text-white">
                                                    {new Date(booking.purchaseDate).toLocaleDateString()}
                                                </div>
                                            ) : (
                                                <>
                                                    <div className="text-sm text-white">
                                                        {booking?.startDate || "N/A"}
                                                    </div>

                                                    <div className="mt-1 text-xs text-[#A1A1AA]">
                                                        to {booking?.endDate || "N/A"}
                                                    </div>
                                                </>
                                            )}

                                        </TableCell>


                                        {/* Total Price */}

                                        <TableCell>

                                            <p className="font-semibold text-[#d8b4fe]">
                                                {booking?.currency?.toLowerCase() === "usd" ? "$" : "৳"}{booking?.totalPrice?.toLocaleString?.() || "0"}
                                            </p>

                                            <p className="mt-1 text-xs text-[#A1A1AA]">
                                                {booking?.quantity ?? 0} units
                                            </p>

                                        </TableCell>

                                    </TableRow>

                                ))}

                            </TableBody>

                        </Table>

                    </div>

                </div>

            )}

        </div>
    );
}
