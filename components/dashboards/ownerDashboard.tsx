


import type { ReactNode } from "react";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

import {
    FiClock,
    FiHeart,
    FiUser,
    FiActivity,
    FiShoppingCart,
    FiBox,

} from "react-icons/fi";
import { IoAddCircleOutline } from "react-icons/io5";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { getEquipments, getOwnerEquipments } from "@/lib/api/equipments";
import { LogoutButton } from "@/components/dashboards/logout-button";
import type { EquipmentDataType } from "@/lib/eqtype";
import { getBookingChartData } from "@/lib/booking-chart-data";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "../ui/badge";
import EditEquipmentDialog from "./EditEquipmentDialog";
import DeleteEquipmentDialog from "./DeleteEquipmentDialog";
import { CreateEquipment } from "./create-equipment";
import { getEquipmentBookings } from "@/lib/api/booking";
import OwnerBookings from "./owner-bookings";
import { FaFirstOrderAlt, FaNoteSticky } from "react-icons/fa6";
import { FaBookmark, FaCartPlus, FaFirstOrder, FaNotesMedical } from "react-icons/fa";
import { PixelmartSellerCharts } from "./pixelmart-overview-charts";



// Sample rental data
/* const rentals = [
  {
    id: 1,
    equipment: "CAT 306 CR Mini Excavator",
    startDate: "Aug 12, 2026",
    endDate: "Aug 13, 2026",
    bookingDate: "Aug 7, 2026",
    total: "$570",
    payment: "Paid",
    status: "Completed",
  },
]; */

export default async function OwnerDashboard() {

    let rentals: EquipmentDataType[] = [];
    let equipmentLoadError = "";
    try {
        rentals = await getOwnerEquipments();
    } catch (error) {
        if (!(error instanceof Error)) {
            throw error;
        }
        equipmentLoadError = error.message;
    }
    const session = await auth.api.getSession({ headers: await headers() });
    const user = session?.user;

    const bookings = await getEquipmentBookings(
        session?.user?.email || ""
    );
    const chartData = getBookingChartData(bookings);

    return (
        <main className="min-h-screen text-[#F4F4F5] relative overflow-clip">

            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,237,0.13),transparent_45%)]" />

            <div className="relative z-10 max-w-[1680px] mx-auto px-5 md:px-10 lg:px-12 py-5">

                {/* Header */}
                <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-10">

                    <div>
                        <p className="text-lg font-bold tracking-[2px] text-purple-300 flex items-center gap-2 mb-3">
                            <span className="w-2 h-2 rounded-full bg-[#d8b4fe]" />
                            {user?.role}
                        </p>

                        <h1 className="text-4xl font-bold tracking-tight leading-tight">
                            Welcome, {user?.name || "Alex"}
                        </h1>

                        <p className="text-[#A1A1AA] mt-3 text-base md:text-lg">
                            Track your rentals, saved equipment, and account details.
                        </p>
                    </div>


                </header>



                {/* Dashboard Tabs */}
                <Tabs
                    defaultValue="rentals"
                    orientation="vertical"
                    className="grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1fr)] gap-5 items-start w-full"
                >

                    {/* Sidebar Navigation */}
                    <TabsList className="glass h-fit w-full lg:sticky lg:top-[92px] lg:self-start flex flex-col items-stretch justify-start gap-2 p-3 rounded-[20px] [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">
                        <TabsTrigger
                            value="rentals"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold
              text-[#D4D4D8] bg-transparent
              border-0 shadow-none outline-none
              focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none
              data-[state=active]:bg-[#49316F]
              data-[state=active]:text-white
              data-[state=active]:border-0
              data-[state=active]:shadow-none
              hover:bg-white/5 border-[#d5d0ff28]"
                        >
                            <FiShoppingCart size={21} />
                            My Rentals
                        </TabsTrigger>

                        <TabsTrigger
                            value="myEquipment"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold
              text-[#D4D4D8] bg-transparent
              border-0 shadow-none outline-none
              focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none
              data-[state=active]:bg-[#49316F]
              data-[state=active]:text-white
              data-[state=active]:border-0
              data-[state=active]:shadow-none
              hover:bg-white/5 border-[#d5d0ff28]"
                        >
                            <FiBox size={21} />
                            My Equipments
                        </TabsTrigger>

                        <TabsTrigger
                            value="favorites"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold
              text-[#D4D4D8] bg-transparent
              border-0 shadow-none outline-none
              focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none
              data-[state=active]:bg-[#49316F]
              data-[state=active]:text-white
              data-[state=active]:border-0
              data-[state=active]:shadow-none
              hover:bg-white/5 border-[#d5d0ff28]"
                        >
                            <FiHeart size={21} />
                            Favorites
                        </TabsTrigger>
                        <TabsTrigger
                            value="postEquipment"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold
              text-[#D4D4D8] bg-transparent
              border-0 shadow-none outline-none
              focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none
              data-[state=active]:bg-[#49316F]
              data-[state=active]:text-white
              data-[state=active]:border-0
              data-[state=active]:shadow-none
              hover:bg-white/5 border-[#d5d0ff28]"
                        >
                            <IoAddCircleOutline size={21} />
                            Post New Equipment
                        </TabsTrigger>


                        <TabsTrigger
                            value="bookings"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold
              text-[#D4D4D8] bg-transparent
              border-0 shadow-none outline-none
              focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none
              data-[state=active]:bg-[#49316F]
              data-[state=active]:text-white
              data-[state=active]:border-0
              data-[state=active]:shadow-none
              hover:bg-white/5 border-[#d5d0ff28]"
                        >
                            <FaCartPlus size={21} />
                            Customer Bookings
                        </TabsTrigger>
                        <TabsTrigger
                            value="profile"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold
              text-[#D4D4D8] bg-transparent
              border-0 shadow-none outline-none
              focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none
              data-[state=active]:bg-[#49316F]
              data-[state=active]:text-white
              data-[state=active]:border-0
              data-[state=active]:shadow-none
              hover:bg-white/5 border-[#d5d0ff28]"
                        >
                            <FiUser size={21} />
                            Profile
                        </TabsTrigger>

                    </TabsList>


                    {/* Right Side Content */}
                    <div className="min-w-0 w-full">
                        {/* My Rentals Content */}
                        <TabsContent
                            value="rentals"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >
                            <PixelmartSellerCharts
                                monthlySales={chartData.monthlySales}
                                monthlyEarnings={chartData.monthlyEarnings}
                                bestSellingProducts={
                                    chartData.bestSellingProducts
                                }
                            />
                        </TabsContent>
                        {/* My Equipment */}
                        <TabsContent
                            value="myEquipment"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                            id="my-equipment-dashboard"
                        >
                            <div className="flex flex-col gap-4">

                                {equipmentLoadError ? (
                                    <div
                                        role="alert"
                                        className="glass rounded-2xl p-6 text-center text-red-200"
                                    >
                                        {equipmentLoadError}
                                    </div>
                                ) : rentals.length > 0 ? (
                                    rentals.map((rental: EquipmentDataType, idx: number) => (

                                        <div
                                            key={rental?._id ?? idx}
                                            className="dashboard-equipment-card glass group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 rounded-2xl p-4 [&]:[transition:border-color_.2s,background_.2s,box-shadow_.2s] [&:hover]:[border-color:#bda4ff9c] [&:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&:hover]:[box-shadow:inset_0_1px_0_#ffffff1b,0_20px_46px_#170e3280] [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]"
                                        >

                                            <Link
                                                href={`/equipment/${rental?._id ?? ""}`}
                                                className="flex min-w-0 flex-1 flex-col gap-4 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 sm:flex-row sm:items-center sm:gap-5"
                                            >
                                                {/* Equipment Image */}
                                                <div className="relative w-full h-44 sm:w-20 sm:h-20 shrink-0 overflow-hidden rounded-xl">
                                                    <Image
                                                        src={rental?.thumbnail || "/images/gear-0.webp"}
                                                        alt={rental?.name || "Equipment"}
                                                        fill
                                                        sizes="80px"
                                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                    />
                                                </div>

                                                {/* Equipment Details */}
                                                <div className="flex-1 min-w-0 space-y-2">

                                                    {/* Name and Category */}
                                                    <div className="flex flex-wrap items-center gap-2">

                                                        <h3 className="text-base font-bold text-white">
                                                            {rental?.name}
                                                        </h3>

                                                        <Badge
                                                            className={`${rental?.status === "pending"
                                                                ? "bg-red-500/10 text-red-300 border border-red-400/20"
                                                                : rental?.status === "approved"
                                                                    ? "bg-emerald-500/10 text-emerald-300 border border-emerald-400/20"
                                                                    : "bg-gray-500/10 text-gray-300 border border-gray-400/20"
                                                                }`}
                                                        >
                                                            {rental?.status}
                                                        </Badge>

                                                        <Badge className="bg-purple-500/10 text-purple-200 border border-purple-400/20">
                                                            {rental?.category}
                                                        </Badge>

                                                    </div>

                                                    {/* Location */}

                                                    {/* Price and Stock */}
                                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">

                                                        <p className="font-semibold text-lg text-[#d8b4fe]">
                                                            ${rental?.price || "0"}
                                                            <span className="text-xs text-[#A1A1AA] font-normal">
                                                                {" "}/ {rental?.fileType || "N/A"}
                                                            </span>
                                                        </p>

                                                        <span className="hidden sm:block text-white/30">•</span>


                                                    </div>

                                                    {/* Owner */}
                                                    <p className="text-xs text-[#A1A1AA]">
                                                        Owner: {rental?.seller?.name || "Unknown"}
                                                    </p>

                                                    <p className="text-xs font-semibold text-purple-300">
                                                        View details
                                                    </p>
                                                </div>
                                            </Link>

                                            {/* Action Buttons */}
                                            <div className="flex flex-row sm:flex-col lg:flex-row gap-2 sm:justify-center shrink-0">

                                                {/* Edit Button */}
                                                <EditEquipmentDialog equipment={rental} />

                                                {/* Delete Dialog */}
                                                <DeleteEquipmentDialog item={rental} />

                                            </div>


                                        </div>

                                    ))
                                ) : (

                                    <div className="glass text-center py-16 rounded-2xl [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">
                                        <p className="text-[#A1A1AA]">
                                            No equipment found.
                                        </p>
                                    </div>

                                )}

                            </div>
                        </TabsContent>
                        {/* My Rentals postEquipment */}
                        <TabsContent
                            value="postEquipment">
                            <CreateEquipment />

                        </TabsContent>


                        {/* Favorites Content */}
                        <TabsContent
                            value="favorites"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >

                            <Card className="glass text-white rounded-[18px] [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">
                                <CardContent className="p-8 text-[#A1A1AA]">
                                    Your saved equipment will appear here.
                                </CardContent>
                            </Card>

                        </TabsContent>


                        {/* Profile Content */}
                        <TabsContent
                            value="profile"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >

                            <Card className="glass text-white rounded-[18px] [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">

                                <CardContent className="p-8 space-y-5">

                                    <div>
                                        <p className="text-sm text-[#A1A1AA] mb-1">
                                            Full name
                                        </p>

                                        <p className="font-semibold">
                                            {user?.name || "Not available"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-[#A1A1AA] mb-1">
                                            Email address
                                        </p>

                                        <p className="font-semibold">
                                            {user?.email || "Not available"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-[#A1A1AA] mb-1">
                                            Account role
                                        </p>

                                        <p className="font-semibold capitalize">
                                            {user?.role || "customer"}
                                        </p>
                                    </div>

                                </CardContent>

                            </Card>

                        </TabsContent>



                        {/* Booking */}

                        <TabsContent
                            value="bookings"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >
                            <OwnerBookings bookings={bookings} />
                        </TabsContent>

                    </div>

                </Tabs>

            </div>

        </main>
    );
}
