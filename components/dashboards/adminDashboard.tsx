import {
    FiClock,
    FiUser,
    FiActivity,
    FiUsers,
    FiBox,
    FiShoppingCart,
    FiPlusSquare,
} from "react-icons/fi";
import DeleteEquipmentDialog from "./DeleteEquipmentDialog";
import { Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

import EditEquipmentDialog from "./EditEquipmentDialog";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import { getEquipments, getOwner, getPendingEquipments, getUsers } from "@/lib/api/equipments";
import { LogoutButton } from "@/components/dashboards/logout-button";
import { BookingDataType, EquipmentDataType } from "@/lib/eqtype";
import { UserType } from "@/app/userType";
import Link from "next/link";
import RoleChangeDialog from "./RoleChangeDialog";
import EditProfileDialog from "./Edit-profile";
import { Check, X } from "lucide-react";
import { CreateEquipment } from "./create-equipment";
import { PendingEquipmentTable } from "./PendingEquipmentTable";
import { getCustomerBookings } from "@/lib/api/booking";
import RemovedEquipmentDialog from "./remove-booking-item";
import { GearGridOverviewCharts } from "./geargrid-overview-charts";

export default async function AdminDashboard() {


    const owners = await getOwner();
    const users = await getUsers();
    const rentals: EquipmentDataType[] = await getEquipments();
    const pendingEquipments: EquipmentDataType[] = await getPendingEquipments();
    const equipmentByCategory = [
        ...rentals,
        ...pendingEquipments,
    ].reduce<{ category: string; count: number }[]>((counts, equipment) => {
        const category = equipment.category || "Uncategorized";
        const existingCategory = counts.find((item) => item.category === category);

        if (existingCategory) {
            existingCategory.count += 1;
        } else {
            counts.push({ category, count: 1 });
        }

        return counts;
    }, []);
    const equipmentByStatus = [
        { status: "Approved", count: rentals.length },
        { status: "Pending", count: pendingEquipments.length },
    ];

    const session = await auth.api.getSession({
        headers: await headers(),
    });
    const bookings = await getCustomerBookings(
        session?.user?.email || ""
    );
    const user = session?.user;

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
                            Manage the marketplace catalog, users, and product reviews.
                        </p>
                    </div>


                </header>

                {/* Dashboard Tabs */}
                <Tabs
                    defaultValue="overview"
                    orientation="vertical"
                    className="grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)] gap-5 items-start w-full"
                >

                    {/* Sidebar Navigation */}
                    <TabsList className="glass h-fit w-full lg:sticky lg:top-[92px] lg:self-start flex flex-col items-stretch justify-start gap-2 p-3 rounded-[20px] [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">
                        <TabsTrigger
                            value="overview"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold text-[#D4D4D8] bg-transparent border-0 shadow-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none data-[state=active]:bg-[#49316F] data-[state=active]:text-white data-[state=active]:border-0 data-[state=active]:shadow-none hover:bg-white/5 border-[#d5d0ff28]"
                        >
                            <FiActivity size={21} />
                            Overview
                        </TabsTrigger>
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
                            value="allEquipment"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold text-[#D4D4D8] bg-transparent border-0 shadow-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none data-[state=active]:bg-[#49316F] data-[state=active]:text-white data-[state=active]:border-0 data-[state=active]:shadow-none hover:bg-white/5 border-[#d5d0ff28]"
                        >
                            <FiBox size={21} />
                            All Equipment
                        </TabsTrigger>

                        <TabsTrigger
                            value="allOwners"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold text-[#D4D4D8] bg-transparent border-0 shadow-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none data-[state=active]:bg-[#49316F] data-[state=active]:text-white data-[state=active]:border-0 data-[state=active]:shadow-none hover:bg-white/5 border-[#d5d0ff28]"
                        >
                            <FiUsers size={21} />
                            All Owners
                        </TabsTrigger>
                        <TabsTrigger
                            value="allUsers"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold text-[#D4D4D8] bg-transparent border-0 shadow-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none data-[state=active]:bg-[#49316F] data-[state=active]:text-white data-[state=active]:border-0 data-[state=active]:shadow-none hover:bg-white/5 border-[#d5d0ff28]"
                        >
                            <FiUsers size={21} />
                            All Users
                        </TabsTrigger>
                        <TabsTrigger
                            value="createPost"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold text-[#D4D4D8] bg-transparent border-0 shadow-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none data-[state=active]:bg-[#49316F] data-[state=active]:text-white data-[state=active]:border-0 data-[state=active]:shadow-none hover:bg-white/5 border-[#d5d0ff28]"
                        >
                            <FiPlusSquare size={21} />
                            Create Equipment
                        </TabsTrigger>

                        <TabsTrigger
                            value="postManagement"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold text-[#D4D4D8] bg-transparent border-0 shadow-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none data-[state=active]:bg-[#49316F] data-[state=active]:text-white data-[state=active]:border-0 data-[state=active]:shadow-none hover:bg-white/5 border-[#d5d0ff28]"
                        >
                            <FiActivity size={21} />
                            Pending Equipment
                        </TabsTrigger>

                        <TabsTrigger
                            value="profile"
                            className="w-full justify-start gap-3 px-3 py-4 rounded-xl text-base font-semibold text-[#D4D4D8] bg-transparent border-0 shadow-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none data-[state=active]:bg-[#49316F] data-[state=active]:text-white data-[state=active]:border-0 data-[state=active]:shadow-none hover:bg-white/5 border-[#d5d0ff28]"
                        >
                            <FiUser size={21} />
                            Profile
                        </TabsTrigger>

                    </TabsList>

                    {/* Right Side Content */}
                    <div className="min-w-0 w-full relative">

                        <TabsContent
                            value="overview"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >
                            <GearGridOverviewCharts
                                equipmentByCategory={equipmentByCategory}
                                equipmentByStatus={equipmentByStatus}
                            />
                        </TabsContent>

                        <TabsContent
                            value="rentals"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >
                            <div className="flex flex-col gap-4">

                                {bookings.length > 0 ? (
                                    bookings.map((booking: BookingDataType, index: number) => (

                                        <div
                                            key={booking?._id ?? `booking-${index}`}
                                            className="dashboard-equipment-card glass group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 rounded-2xl p-4 [&]:[transition:border-color_.2s,background_.2s,box-shadow_.2s] [&:hover]:[border-color:#bda4ff9c] [&:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&:hover]:[box-shadow:inset_0_1px_0_#ffffff1b,0_20px_46px_#170e3280] [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]"
                                        >

                                            {/* Equipment Image and Details */}
                                            <Link
                                                href={`/equipment/${booking?.equipmentId ?? ""}`}
                                                className="flex min-w-0 flex-1 flex-col gap-4 rounded-xl sm:flex-row sm:items-center sm:gap-5"
                                            >

                                                <div className="relative w-full h-44 sm:w-20 sm:h-20 shrink-0 overflow-hidden rounded-xl">
                                                    <Image
                                                        src={booking?.equipmentImage || "/images/gear-0.webp"}
                                                        alt={booking?.equipmentName || "Equipment"}
                                                        fill
                                                        sizes="80px"
                                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                    />
                                                </div>

                                                <div className="flex-1 min-w-0 space-y-2">

                                                    {/* Name and Badges */}
                                                    <div className="flex flex-wrap items-center gap-2">

                                                        <h3 className="text-base font-bold text-white">
                                                            {booking?.equipmentName || "Equipment"}
                                                        </h3>

                                                        <Badge
                                                            className={`${booking?.payment?.status === "paid"
                                                                ? "bg-emerald-500/10 text-emerald-300 border border-emerald-400/20"
                                                                : "bg-amber-500/10 text-amber-300 border border-amber-400/20"
                                                                }`}
                                                        >
                                                            {booking?.payment?.status || "Pending"}
                                                        </Badge>

                                                        <Badge className="bg-purple-500/10 text-purple-200 border border-purple-400/20">
                                                            {booking?.purchaseType || booking?.rentalType || "Rental"}
                                                        </Badge>

                                                    </div>

                                                    {/* Booking Dates */}
                                                    <p className="text-sm text-[#A1A1AA]">
                                                        {booking?.purchaseDate
                                                            ? `Purchased: ${new Date(booking.purchaseDate).toLocaleDateString()}`
                                                            : `Rental Period: ${booking?.startDate || "N/A"} - ${booking?.endDate || "N/A"}`}
                                                    </p>

                                                    {/* Price and Quantity */}
                                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">

                                                        <p className="font-semibold text-[#d8b4fe]">
                                                            {booking?.currency?.toLowerCase() === "usd" ? "$" : "৳"}{booking?.totalPrice?.toLocaleString?.() || "0"}
                                                            <span className="text-xs text-[#A1A1AA] font-normal">
                                                                {" "}Total Price
                                                            </span>
                                                        </p>

                                                        <span className="hidden sm:block text-white/30">•</span>

                                                        <p className="text-emerald-300 font-medium">
                                                            Quantity: {booking?.quantity ?? 0} units
                                                        </p>

                                                    </div>

                                                    {/* Owner */}
                                                    <p className="text-xs text-[#A1A1AA]">
                                                        Seller: {booking?.owner?.name || "Unknown"}
                                                    </p>

                                                    <p className="text-xs font-semibold text-purple-300">
                                                        View equipment details
                                                    </p>

                                                </div>

                                            </Link>

                                            {/* Booking Information */}
                                            <div className="flex flex-row sm:flex-col lg:flex-row gap-2 sm:justify-center shrink-0">

                                                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                                                    <p className="text-xs text-[#A1A1AA]">
                                                        Booking ID
                                                    </p>
                                                    <p className="text-xs text-white font-medium">
                                                        #{booking?._id?.slice(-8) || "N/A"}
                                                    </p>
                                                </div>

                                            </div>
                                            <div className="flex flex-row sm:flex-col lg:flex-row gap-2 sm:justify-center shrink-0">

                                                {/* Delete Dialog */}
                                                <RemovedEquipmentDialog item={booking} />

                                            </div>

                                        </div>

                                    ))
                                ) : (

                                    <div className="glass text-center py-16 rounded-2xl [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">
                                        <p className="text-[#A1A1AA]">
                                            No bookings found.
                                        </p>
                                    </div>

                                )}

                            </div>
                        </TabsContent>
                        {/* All Equipment */}
                        <TabsContent
                            value="allEquipment"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >
                            <div className="flex flex-col gap-4">

                                {rentals.length > 0 ? (
                                    rentals.map((rental: EquipmentDataType, index) => (

                                        <div
                                            key={rental?._id ?? `equipment-${index}`}
                                            className="dashboard-equipment-card glass group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 rounded-2xl p-4 [&]:[transition:border-color_.2s,background_.2s,box-shadow_.2s] [&:hover]:[border-color:#bda4ff9c] [&:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&:hover]:[box-shadow:inset_0_1px_0_#ffffff1b,0_20px_46px_#170e3280] [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]"
                                        >

                                            <Link
                                                href={`/equipment/${rental?._id ?? ""}`}
                                                className="flex min-w-0 flex-1 flex-col gap-4 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 sm:flex-row sm:items-center sm:gap-5"
                                            >
                                                {/* Equipment Image */}
                                                <div className="relative w-full h-44 sm:w-20 sm:h-20 shrink-0 overflow-hidden rounded-xl">
                                                    <Image
                                                        src={rental?.thumbnail || rental?.image || "/images/gear-0.webp"}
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
                                                            {rental?.name || "Equipment"}
                                                        </h3>

                                                        <Badge className="bg-emerald-500/10 text-emerald-300 border border-emerald-400/20">
                                                            Approved
                                                        </Badge>

                                                        <Badge className="bg-purple-500/10 text-purple-200 border border-purple-400/20">
                                                            {rental?.category || "Uncategorized"}
                                                        </Badge>

                                                    </div>

                                                    {/* Location */}
                                                    <p className="text-sm text-[#A1A1AA] truncate">
                                                        Location: {rental?.location || "Unknown"}
                                                    </p>

                                                    {/* Price and Stock */}
                                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">

                                                        <p className="font-semibold text-[#d8b4fe]">
                                                            ৳{(rental?.rentalPrice ?? rental?.discountPrice ?? rental?.price)?.toLocaleString?.() || "0"}
                                                            <span className="text-xs text-[#A1A1AA] font-normal">
                                                                {" "}/ {(rental?.rentalType ?? rental?.fileType)?.toLowerCase() || "N/A"}
                                                            </span>
                                                        </p>

                                                        <span className="hidden sm:block text-white/30">•</span>

                                                        <p className="text-emerald-300 font-medium">
                                                            Available Stock: {rental?.availableQuantity ?? 0} units
                                                        </p>

                                                    </div>

                                                    {/* Owner */}
                                                    <p className="text-xs text-[#A1A1AA]">
                                                        Owner: {rental?.owner?.name || rental?.seller?.name || "Unknown"}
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

                        {/* Post Management */}
                        <TabsContent
                            value="postManagement"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >
                            <PendingEquipmentTable equipments={pendingEquipments} />
                        </TabsContent>
                        {/* My Rentals postEquipment */}
                        <TabsContent
                            value="createPost">
                            <CreateEquipment />

                        </TabsContent>
                        {/* All Owners */}
                        <TabsContent
                            value="allOwners"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >
                            <div className="glass rounded-[18px] overflow-hidden [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">
                                <div className="overflow-x-auto">
                                    <Table className="w-full">

                                        <TableHeader>
                                            <TableRow className="border-b border-white/15 hover:bg-transparent">
                                                <TableHead className="text-[#E4E4E7]">Image</TableHead>
                                                <TableHead className="text-[#E4E4E7]">Name</TableHead>
                                                <TableHead className="text-[#E4E4E7]">Email</TableHead>
                                                <TableHead className="text-[#E4E4E7]">Role</TableHead>
                                            </TableRow>
                                        </TableHeader>

                                        <TableBody>
                                            {owners.length > 0 ? (
                                                owners.map((owner: UserType, index: number) => (
                                                    <TableRow key={owner?._id ?? `owner-${index}`}>

                                                        <TableCell>
                                                            <Image
                                                                src={owner?.image || "/images/gear-0.webp"}
                                                                alt={owner?.name || "Owner"}
                                                                width={40}
                                                                height={40}
                                                                className="w-10 h-10 rounded-full object-cover"
                                                            />
                                                        </TableCell>

                                                        <TableCell className="font-semibold text-[#F4F4F5]">
                                                            {owner?.name || "Unknown"}
                                                        </TableCell>

                                                        <TableCell className="text-[#E4E4E7]">
                                                            {owner?.email || "No email"}
                                                        </TableCell>

                                                        {/* Role Dropdown */}
                                                        <TableCell>
                                                            <RoleChangeDialog role={owner?.role || "customer"} />
                                                        </TableCell>

                                                    </TableRow>
                                                ))
                                            ) : (
                                                <TableRow>
                                                    <TableCell
                                                        colSpan={4}
                                                        className="text-center py-10 text-[#A1A1AA]"
                                                    >
                                                        No owners found.
                                                    </TableCell>
                                                </TableRow>
                                            )}
                                        </TableBody>

                                    </Table>
                                </div>
                            </div>
                        </TabsContent>
                        {/* All Users */}
                        <TabsContent
                            value="allUsers"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >
                            <div className="glass rounded-[18px] overflow-hidden [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">
                                <div className="overflow-x-auto">
                                    <Table className="w-full">

                                        <TableHeader>
                                            <TableRow className="border-b border-white/15 hover:bg-transparent">
                                                <TableHead className="text-[#E4E4E7]">Image</TableHead>
                                                <TableHead className="text-[#E4E4E7]">Name</TableHead>
                                                <TableHead className="text-[#E4E4E7]">Email</TableHead>
                                                <TableHead className="text-[#E4E4E7]">Role</TableHead>
                                            </TableRow>
                                        </TableHeader>

                                        <TableBody>
                                            {users.length > 0 ? (
                                                users.map((user: UserType, index: number) => (
                                                    <TableRow key={user?._id ?? `user-${index}`}>

                                                        <TableCell>
                                                            <Image
                                                                src={user?.image || "https://cdn.pixabay.com/photo/2023/05/02/10/35/avatar-7964945_1280.png"}
                                                                alt={user?.name || "User"}
                                                                width={40}
                                                                height={40}
                                                                className="w-10 h-10 rounded-full object-cover"
                                                            />
                                                        </TableCell>

                                                        <TableCell className="font-semibold text-[#F4F4F5]">
                                                            {user?.name || "Unknown"}
                                                        </TableCell>

                                                        <TableCell className="text-[#E4E4E7]">
                                                            {user?.email || "No email"}
                                                        </TableCell>

                                                        {/* Role Dropdown */}
                                                        <TableCell>
                                                            <RoleChangeDialog role={user?.role || "customer"} />
                                                        </TableCell>

                                                    </TableRow>
                                                ))
                                            ) : (
                                                <TableRow>
                                                    <TableCell
                                                        colSpan={4}
                                                        className="text-center py-10 text-[#A1A1AA]"
                                                    >
                                                        No users found.
                                                    </TableCell>
                                                </TableRow>
                                            )}
                                        </TableBody>

                                    </Table>
                                </div>
                            </div>
                        </TabsContent>

                        {/* Profile */}
                        <TabsContent
                            value="profile"
                            className="mt-0 w-full outline-none focus-visible:ring-0"
                        >

                            <Card className="glass text-white rounded-[18px] [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">

                                <CardContent className="p-8 space-y-5">
                                    <div>
                                        <Image
                                            className="rounded-6xl"
                                            src={user?.image || "https://cdn.pixabay.com/photo/2023/05/02/10/35/avatar-7964945_1280.png"}
                                            width={60}
                                            height={60}
                                            alt="profile"
                                        >

                                        </Image>
                                    </div>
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
                                <div className="absolute top-4 right-4">
                                    <EditProfileDialog user={{ name: user?.name, image: user?.image, email: user?.email }} />

                                </div>

                            </Card>

                        </TabsContent>

                    </div>

                </Tabs>

            </div>

        </main>
    );
}
