
import { Catalog } from "@/components/catalog";
import EquipmentCard from "@/components/equipment-card";
import { getEquipments } from "@/lib/api/equipments";
import { EquipmentDataType } from "@/lib/eqtype";

import React from "react";
type SearchParams = {
    search?: string;
    category?: string;
    rentalType?: string;
    price?: string;
    availability?: string;
    sort?: string;
    ownerEmail?: string;
    ownerName?: string;
};
const Allequipment = async ({
    searchParams,
}: {
    searchParams: Promise<SearchParams>;
}) => {

    const params = await searchParams;
    const ownerEmail = params.ownerEmail?.toLowerCase();
    const allRentals: EquipmentDataType[] = await getEquipments();
    const categories = Array.from(
        new Set(allRentals.map((equipment) => equipment.category).filter(Boolean)),
    ).sort((a, b) => a.localeCompare(b));
    const rentalTypes = Array.from(
        new Set(
            allRentals
                .map((equipment) => equipment.rentalType ?? equipment.fileType)
                .filter((value): value is string => Boolean(value)),
        ),
    ).sort((a, b) => a.localeCompare(b));
    const search = params.search?.trim().toLowerCase();

    const rentals = allRentals.filter((equipment) => {
        const price =
            equipment.rentalPrice ??
            equipment.discountPrice ??
            equipment.price;
        const ownerMatches =
            !ownerEmail ||
            (equipment.owner?.email ?? equipment.seller?.email)?.toLowerCase() ===
                ownerEmail;
        const categoryMatches =
            !params.category || equipment.category === params.category;
        const equipmentType = equipment.rentalType ?? equipment.fileType;
        const rentalTypeMatches =
            !params.rentalType ||
            equipmentType?.toLowerCase() === params.rentalType.toLowerCase();
        const priceMatches =
            !params.price ||
            params.price === "all" ||
            (params.price === "0-5k" &&
                price >= 0 &&
                price <= 5000) ||
            (params.price === "5k-10k" &&
                price > 5000 &&
                price <= 10000) ||
            (params.price === "10k-20k" &&
                price > 10000 &&
                price <= 20000) ||
            (params.price === "20k+" && price > 20000) ||
            !["0-5k", "5k-10k", "10k-20k", "20k+"].includes(params.price);
        const availabilityMatches =
            !params.availability ||
            params.availability === "all" ||
            (params.availability === "available" &&
                (equipment.availableQuantity ?? 1) > 0) ||
            (params.availability === "unavailable" &&
                (equipment.availableQuantity ?? 1) <= 0);
        const searchMatches =
            !search ||
            [equipment.name, equipment.category, equipment.location].some(
                (value) => value?.toLowerCase().includes(search),
            );

        return (
            ownerMatches &&
            categoryMatches &&
            rentalTypeMatches &&
            priceMatches &&
            availabilityMatches &&
            searchMatches
        );
    });
    const sort = params.sort || "recent";
    rentals.sort((a, b) => {
        if (sort === "low-to-high") {
            return (
                (a.rentalPrice ?? a.discountPrice ?? a.price) -
                (b.rentalPrice ?? b.discountPrice ?? b.price)
            );
        }
        if (sort === "high-to-low") {
            return (
                (b.rentalPrice ?? b.discountPrice ?? b.price) -
                (a.rentalPrice ?? a.discountPrice ?? a.price)
            );
        }
        return String(b._id).localeCompare(String(a._id));
    });

    return (
        <div className="equipment-page [&]:[min-height:100vh] [&]:[background:transparent]">
            <main className="equipment-layout shell [&]:[width:min(calc(100%_-_64px),1440px)] [&]:[margin-inline:auto] [&]:[padding-block:28px_64px] [&]:[display:grid] [&]:[grid-template-columns:minmax(260px,300px)_minmax(0,1fr)] [&]:[align-items:start] [&]:[gap:30px] max-[900px]:[&]:[grid-template-columns:minmax(0,1fr)] max-[900px]:[&]:[gap:24px] [&]:[width:min(100%_-_96px,_1280px)] [&]:[margin-inline:auto] max-[900px]:[&]:[width:calc(100%_-_48px)] max-[680px]:[&]:[width:calc(100%_-_32px)]">
                <Catalog
                    params={params}
                    categories={categories}
                    rentalTypes={rentalTypes}
                />

                <section className="equipment-results [&]:[min-width:0] [&]:[padding-top:4px]">
                    <div className="section-heading equipment-results-heading [&]:[display:none] max-[900px]:[&]:[display:none] min-[901px]:[&]:[display:flex] [&]:[display:flex] [&]:[justify-content:space-between] [&]:[gap:14px] [&]:[align-items:flex-end] [&]:[margin-bottom:18px] [&_h2]:[font-size:clamp(29px,3vw,43px)] [&_h2]:[font-weight:700] [&_h2]:[letter-spacing:-.057em] [&_.screen-title]:[font-size:clamp(29px,3vw,43px)] [&_.screen-title]:[font-weight:700] [&_.screen-title]:[letter-spacing:-.057em] [&_.eyebrow]:[margin-bottom:7px] max-[680px]:[&]:[flex-wrap:wrap] max-[680px]:[&]:[align-items:flex-start]">
                        <div>
                            <p className="eyebrow [&]:[display:flex] [&]:[width:fit-content] [&]:[align-items:center] [&]:[gap:8px] [&]:[font-weight:800] [&]:[font-size:14px] [&]:[letter-spacing:.105em] [&]:[line-height:1.3] [&]:[color:#cebaff] [&_i]:[width:6px] [&_i]:[height:6px] [&_i]:[background:#d8a1ff] [&_i]:[border-radius:50%] [&_i]:[flex:none] [&_i]:[box-shadow:0_0_9px_#d8a1ff99] max-[680px]:[&]:[letter-spacing:.075em]">
                                <i />
                                EXPLORE OUR COLLECTION
                            </p>

                            <h1 className="screen-title">
                                {params.ownerName
                                    ? `${params.ownerName}'s equipment`
                                    : "All equipment"}
                            </h1>

                            <p className="muted mt-2 [&]:[color:#b8b7cc]">
                                {params.ownerName
                                    ? `Browse all equipment listed by ${params.ownerName}.`
                                    : "Find the right equipment for your next project."}
                            </p>
                        </div>

                        <p className="muted equipment-count [&]:[flex:none] [&]:[padding-bottom:6px] [&]:[white-space:nowrap] [&_span]:[color:#e8d8ff] [&_span]:[font-weight:800] [&]:[color:#b8b7cc]">
                            <span>{rentals.length}</span> Equipment Found
                        </p>
                    </div>

                    {rentals.length > 0 ? (
                        <div className="equipment-card-grid [&]:[display:grid] [&]:[grid-template-columns:repeat(2,minmax(0,1fr))] [&]:[align-items:start] [&]:[gap:18px] max-[680px]:[&]:[grid-template-columns:minmax(0,1fr)] max-[680px]:[&]:[gap:16px] min-[1200px]:[&]:[grid-template-columns:repeat(3,minmax(0,1fr))] min-[1200px]:[&]:[gap:16px]">
                            {rentals.map((equipment: EquipmentDataType) => (
                                <EquipmentCard
                                    key={equipment._id}
                                    equipment={equipment}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="equipment-empty-state [&]:[display:grid] [&]:[justify-items:center] [&]:[gap:8px] [&]:[padding:64px_24px] [&]:[border:1px_solid_#c4a5ff38] [&]:[border-radius:18px] [&]:[background:radial-gradient(120%_90%_at_0%_0%,#a855f726,transparent_60%),linear-gradient(145deg,#27203de8,#111a24ed)] [&]:[text-align:center] [&_h2]:[color:#f4edff] [&_h2]:[font-size:20px] [&_h2]:[font-weight:700] [&_p]:[color:#b8b7cc]">
                            <h2>No Equipment Found</h2>
                            <p>
                                There are currently no equipment available.
                                Please check back later.
                            </p>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
};

export default Allequipment;
