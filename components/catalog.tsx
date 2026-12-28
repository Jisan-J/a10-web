
"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";

import { categories } from "@/data/market";
import { FiSearch } from "react-icons/fi";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type CatalogParams = {
    search?: string;
    category?: string;
    rentalType?: string;
    price?: string;
    availability?: string;
    sort?: string;
    ownerEmail?: string;
    ownerName?: string;
};

export function Catalog({ params }: { params: CatalogParams }) {

    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const [search, setSearch] = useState(params.search ?? "");

    // Update URL Search Params
    const updateFilter = (key: string, value: string) => {

        const query = new URLSearchParams(searchParams.toString());

        if (value && value !== "all") {
            query.set(key, value);
        } else {
            query.delete(key);
        }

        const queryString = query.toString();

        router.push(
            queryString ? `${pathname}?${queryString}` : pathname
        );
    };

    // Search Handler
    const handleSearch = () => {
        updateFilter("search", search.trim());
    };

    // Reset All Filters
    const resetFilters = () => {
        setSearch("");
        const ownerQuery = new URLSearchParams();

        if (params.ownerEmail) {
            ownerQuery.set("ownerEmail", params.ownerEmail);
        }
        if (params.ownerName) {
            ownerQuery.set("ownerName", params.ownerName);
        }

        const queryString = ownerQuery.toString();
        router.push(queryString ? `${pathname}?${queryString}` : pathname);
    };

    return (
        <aside className="catalog-sidebar [&]:[position:sticky] [&]:[top:88px] [&]:[align-self:start] [&]:[max-height:calc(100vh_-_104px)] [&]:[overflow-y:auto] [&]:[overscroll-behavior:contain] [&_.section-heading]:[margin-bottom:18px] [&_.filters]:[grid-template-columns:minmax(0,1fr)] [&_.filters]:[margin-top:0] [&_.catalog-filter-card[data-slot=card]]:[gap:14px] [&_.catalog-filter-card[data-slot=card]]:[padding:16px] [&_.catalog-filter-card[data-slot=card]]:[border-color:#c4a5ff40] [&_.catalog-filter-card[data-slot=card]]:[background:radial-gradient(130%_80%_at_0%_0%,#a855f733,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#c084fc20,transparent_58%),linear-gradient(145deg,#282044e8_0%,#171423ed_55%,#111b27e8_100%)] [&_.catalog-filter-card[data-slot=card]]:[box-shadow:inset_0_1px_0_#ffffff17,0_18px_48px_#02061770] [&_.catalog-filter-card[data-slot=card]]:[backdrop-filter:blur(20px)_saturate(145%)] max-[900px]:[&]:[position:static] max-[900px]:[&]:[max-height:none] max-[900px]:[&]:[overflow:visible] max-[900px]:[&_.filters]:[grid-template-columns:repeat(2,minmax(0,1fr))] max-[900px]:[&_.search-field]:[grid-column:1/-1] min-[901px]:[&_>_.section-heading]:[display:none] min-[901px]:[&_.catalog-bar]:[align-items:stretch] min-[901px]:[&_.catalog-bar]:[flex-direction:column] min-[901px]:[&_.catalog-bar]:[margin-top:16px] min-[901px]:[&_.catalog-bar_>_div]:[display:grid] min-[901px]:[&_.catalog-bar_>_div]:[grid-template-columns:minmax(0,1fr)] min-[901px]:[&_.catalog-bar_.btn]:[width:100%] min-[901px]:[&_.catalog-bar_.btn]:[max-width:none] min-[901px]:[&_.catalog-bar_select]:[width:100%] min-[901px]:[&_.catalog-bar_select]:[max-width:none]">

            {/* Heading */}
            <div className="section-heading [&]:[display:flex] [&]:[justify-content:space-between] [&]:[gap:14px] [&]:[align-items:flex-end] [&]:[margin-bottom:18px] [&_h2]:[font-size:clamp(29px,3vw,43px)] [&_h2]:[font-weight:700] [&_h2]:[letter-spacing:-.057em] [&_.screen-title]:[font-size:clamp(29px,3vw,43px)] [&_.screen-title]:[font-weight:700] [&_.screen-title]:[letter-spacing:-.057em] [&_.eyebrow]:[margin-bottom:7px] max-[680px]:[&]:[flex-wrap:wrap] max-[680px]:[&]:[align-items:flex-start]">
                <div>

                    <p className="eyebrow [&]:[display:flex] [&]:[width:fit-content] [&]:[align-items:center] [&]:[gap:8px] [&]:[font-weight:800] [&]:[font-size:14px] [&]:[letter-spacing:.105em] [&]:[line-height:1.3] [&]:[color:#cebaff] [&_i]:[width:6px] [&_i]:[height:6px] [&_i]:[background:#d8a1ff] [&_i]:[border-radius:50%] [&_i]:[flex:none] [&_i]:[box-shadow:0_0_9px_#d8a1ff99] max-[680px]:[&]:[letter-spacing:.075em]">
                        <i />
                        THE MARKETPLACE
                    </p>

                    <h1 className="screen-title">
                        {params.ownerName
                            ? `${params.ownerName}'s equipment`
                            : "All equipment"}
                    </h1>

                    <p className="muted mt-2 [&]:[color:#b8b7cc]">
                        {params.ownerName
                            ? `Browse all equipment listed by ${params.ownerName}.`
                            : "Find professional gear for your next project."}
                    </p>

                </div>
            </div>


            {/* Filters */}
            <Card className="glass filters catalog-filter-card [&_.field_select]:[border-color:#c4a5ff35] [&_.field_select]:[background:#0c0b18b8] [&_.search-field_[data-slot=input]]:[border-color:#c4a5ff35] [&_.search-field_[data-slot=input]]:[background:#0c0b18b8] [&]:[display:grid] [&]:[grid-template-columns:1.6fr_repeat(4,minmax(0,1fr))] [&]:[align-items:end] [&]:[gap:12px] [&]:[padding:15px] [&]:[margin-top:20px] max-[900px]:[&]:[grid-template-columns:repeat(2,minmax(0,1fr))] [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">

                {/* Search */}
                <label className="search-field [&]:[display:flex] [&]:[align-items:center] [&]:[position:relative] [&]:[min-width:0] [&_svg]:[position:absolute] [&_svg]:[left:10px] [&_svg]:[color:#caafea] [&_svg]:[pointer-events:none] [&_input]:[padding-left:35px] [&_[data-slot=input]]:[background:#13111f] [&_[data-slot=input]]:[padding-left:35px] max-[900px]:[&]:[grid-column:1/-1]">

                    <FiSearch
                        size={19}
                        className="shrink-0"
                        aria-hidden="true"
                    />

                    <Input
                        type="search"
                        aria-label="Search equipment or location"
                        placeholder="Search equipment, category"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                handleSearch();
                            }
                        }}
                    />

                </label>


                {/* Category */}
                <label className="field [&]:[display:grid] [&]:[gap:6px] [&]:[min-width:0] [&]:[color:#e9e0f5] [&]:[font-weight:700] [&_input]:[font-weight:500] [&_select]:[font-weight:500] [&_textarea]:[font-weight:500] [&_[data-slot=input]]:[background:#13111f]">

                    Category

                    <select
                        value={params.category || "all"}
                        onChange={(e) =>
                            updateFilter("category", e.target.value)
                        }
                    >

                        <option value="all">
                            All categories
                        </option>

                        {categories.map(([category]) => (

                            <option
                                key={category}
                                value={category}
                            >
                                {category}
                            </option>

                        ))}

                    </select>

                </label>


                {/* Rental Type */}
                <label className="field [&]:[display:grid] [&]:[gap:6px] [&]:[min-width:0] [&]:[color:#e9e0f5] [&]:[font-weight:700] [&_input]:[font-weight:500] [&_select]:[font-weight:500] [&_textarea]:[font-weight:500] [&_[data-slot=input]]:[background:#13111f]">

                    Rental type

                    <select
                        value={params.rentalType || "all"}
                        onChange={(e) =>
                            updateFilter("rentalType", e.target.value)
                        }
                    >

                        <option value="all">
                            Any period
                        </option>

                        <option value="Daily">
                            Daily
                        </option>

                        <option value="Weekly">
                            Weekly
                        </option>

                        <option value="Monthly">
                            Monthly
                        </option>

                    </select>

                </label>


                {/* Price Range */}
                <label className="field [&]:[display:grid] [&]:[gap:6px] [&]:[min-width:0] [&]:[color:#e9e0f5] [&]:[font-weight:700] [&_input]:[font-weight:500] [&_select]:[font-weight:500] [&_textarea]:[font-weight:500] [&_[data-slot=input]]:[background:#13111f]">

                    Price range

                    <select
                        value={params.price || "all"}
                        onChange={(e) =>
                            updateFilter("price", e.target.value)
                        }
                    >

                        <option value="all">
                            Any price
                        </option>

                        <option value="0-5k">
                            0 - 5K
                        </option>

                        <option value="5k-10k">
                            5K - 10K
                        </option>

                        <option value="10k-20k">
                            10K - 20K
                        </option>

                        <option value="20k+">
                            20K+
                        </option>

                    </select>

                </label>


                {/* Availability */}
                <label className="field [&]:[display:grid] [&]:[gap:6px] [&]:[min-width:0] [&]:[color:#e9e0f5] [&]:[font-weight:700] [&_input]:[font-weight:500] [&_select]:[font-weight:500] [&_textarea]:[font-weight:500] [&_[data-slot=input]]:[background:#13111f]">

                    Availability

                    <select
                        value={params.availability || "all"}
                        onChange={(e) =>
                            updateFilter("availability", e.target.value)
                        }
                    >

                        <option value="all">
                            Any availability
                        </option>

                        <option value="available">
                            Available
                        </option>

                        <option value="unavailable">
                            Unavailable
                        </option>

                    </select>

                </label>

            </Card>


            {/* Catalog Bottom Bar */}
            <div className="catalog-bar [&]:[display:flex] [&]:[align-items:center] [&]:[justify-content:space-between] [&]:[flex-wrap:wrap] [&]:[gap:10px] [&]:[margin:15px_0] [&_select]:[width:auto] [&_select]:[max-width:100%]">

                <p className="muted [&]:[color:#b8b7cc]">
                    Explore equipment listings
                </p>

                <div className="flex flex-wrap gap-2">

                    {/* Reset */}
                    <button
                        type="button"
                        className="btn secondary [&]:[color:#f4f0ff] [&]:[background:#27213780] [&]:[border-color:#d1b6ff50] [&]:[backdrop-filter:blur(14px)_saturate(140%)] [&:hover]:[background:#35294d] [&]:[min-height:44px] [&]:[padding:10px_16px] [&]:[border-radius:9px] [&]:[display:inline-flex] [&]:[align-items:center] [&]:[justify-content:center] [&]:[gap:9px] [&]:[width:fit-content] [&]:[font-weight:800] [&]:[line-height:1.25] [&]:[text-align:center] [&]:[border:1px_solid_transparent] [&]:[transition:background_.18s,border-color_.18s,box-shadow_.18s] [&[data-slot=button]]:[height:auto] [&[data-slot=button]]:[font-weight:800] [&[data-slot=button]]:[white-space:normal] [&[data-slot=button]:hover]:[height:auto] [&[data-slot=button]:hover]:[font-weight:800] [&[data-slot=button]:hover]:[white-space:normal] [&[data-slot=button].primary]:[background:linear-gradient(110deg,#7c3aed,#6a2bdb)] [&[data-slot=button].primary]:[color:white] [&[data-slot=button].secondary]:[background:#272137a8] [&[data-slot=button].secondary]:[color:#f4f0ff] [&[data-slot=button].secondary:hover]:[background:#35294d] [&[data-slot=button].ghost:hover]:[background:#35294d]"
                        onClick={resetFilters}
                    >
                        Reset filters
                    </button>


                    {/* Sorting */}
                    <select
                        aria-label="Sort equipment"
                        value={params.sort || "all"}
                        onChange={(e) =>
                            updateFilter("sort", e.target.value)
                        }
                    >

                        <option value="all">
                            Featured
                        </option>

                        <option value="low-to-high">
                            Price: low to high
                        </option>

                        <option value="high-to-low">
                            Price: high to low
                        </option>

                        <option value="recent">
                            Recently added
                        </option>

                    </select>

                </div>

            </div>

        </aside>
    );
}
