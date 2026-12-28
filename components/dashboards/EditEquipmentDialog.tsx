
"use client";

import { useState } from "react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { updateEquipment } from "@/lib/action/curd-action";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import { Pencil } from "lucide-react";


type EquipmentDataType = {
    _id: string;
    name: string;
    description: string;
    category: string;
    rentalPrice: number;
    rentalType: string;
    location: string;
    availableQuantity: number;
    image: string;
    owner: {
        name: string;
        email: string;
        phone: string;
        image: string;
    };
    termsAndConditions: string;
    status: string;
};


export default function EditEquipmentDialog({
    equipment,
}: {
    equipment: EquipmentDataType;
}) {
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);

    const [formData, setFormData] = useState(equipment);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                name === "rentalPrice" || name === "availableQuantity"
                    ? Number(value)
                    : value,
        }));
    };
    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const updatedData = {
            name: formData.name,
            description: formData.description,
            category: formData.category,
            rentalPrice: formData.rentalPrice,
            rentalType: formData.rentalType,
            location: formData.location,
            availableQuantity: formData.availableQuantity,
            image: formData.image,
            termsAndConditions: formData.termsAndConditions,
        };

        try {
            await updateEquipment(equipment._id, updatedData);

            toast.success("Equipment updated successfully!");

            setOpen(false);

            // Updated data দেখানোর জন্য page refresh
            window.location.reload();

        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={(value) => {
            setOpen(value);

            if (value) {
                setFormData(equipment);
            }
        }}>

            <DialogTrigger asChild>
                <Button
                    variant="ghost"
                    size="sm"
                    className="text-purple-200 hover:text-white hover:bg-purple-500/20"
                >
                    <Pencil size={16} />
                    Edit
                </Button>
            </DialogTrigger>


            <DialogContent className="glass w-[95vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto text-white [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">

                <DialogHeader>
                    <DialogTitle className="text-xl font-bold">
                        Edit Equipment
                    </DialogTitle>

                    <DialogDescription className="text-[#A1A1AA]">
                        Update your equipment information and rental details.
                    </DialogDescription>
                </DialogHeader>


                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-3">

                    {/* Equipment Name */}
                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">
                            Equipment Name
                        </label>

                        <Input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="bg-[#09090B]/70 border-white/15 text-white"
                        />
                    </div>


                    {/* Category */}
                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">
                            Category
                        </label>

                        <Select
                            value={formData.category}
                            onValueChange={(value) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    category: value,
                                }))
                            }
                        >
                            <SelectTrigger className="bg-[#09090B]/70 border-white/15 text-white">
                                <SelectValue placeholder="Select category" />
                            </SelectTrigger>

                            <SelectContent className="glass [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">
                                <SelectItem value="Construction">Construction</SelectItem>
                                <SelectItem value="Transportation">Transportation</SelectItem>
                                <SelectItem value="Electronics">Electronics</SelectItem>
                                <SelectItem value="Technology">Technology</SelectItem>
                                <SelectItem value="Agriculture">Agriculture</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>


                    {/* Rental Price */}
                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">
                            Rental Price (৳)
                        </label>

                        <Input
                            type="number"
                            name="rentalPrice"
                            value={formData.rentalPrice}
                            onChange={handleChange}
                            className="bg-[#09090B]/70 border-white/15 text-white"
                        />
                    </div>


                    {/* Rental Type */}
                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">
                            Rental Type
                        </label>

                        <Select
                            value={formData.rentalType}
                            onValueChange={(value) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    rentalType: value,
                                }))
                            }
                        >
                            <SelectTrigger className="bg-[#09090B]/70 border-white/15 text-white">
                                <SelectValue placeholder="Select rental type" />
                            </SelectTrigger>

                            <SelectContent className="glass [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">
                                <SelectItem value="Hourly">Hourly</SelectItem>
                                <SelectItem value="Daily">Daily</SelectItem>
                                <SelectItem value="Weekly">Weekly</SelectItem>
                                <SelectItem value="Monthly">Monthly</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>


                    {/* Location */}
                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">
                            Location
                        </label>

                        <Input
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            className="bg-[#09090B]/70 border-white/15 text-white"
                        />
                    </div>


                    {/* Available Quantity */}
                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">
                            Available Quantity
                        </label>

                        <Input
                            type="number"
                            name="availableQuantity"
                            value={formData.availableQuantity}
                            onChange={handleChange}
                            className="bg-[#09090B]/70 border-white/15 text-white"
                        />
                    </div>


                    {/* Image URL */}
                    <div className="space-y-2 sm:col-span-2">
                        <label className="text-sm text-gray-300">
                            Equipment Image URL
                        </label>

                        <Input
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            className="bg-[#09090B]/70 border-white/15 text-white"
                        />
                    </div>


                    {/* Description */}
                    <div className="space-y-2 sm:col-span-2">
                        <label className="text-sm text-gray-300">
                            Description
                        </label>

                        <Textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={3}
                            className="bg-[#09090B]/70 border-white/15 text-white resize-none"
                        />
                    </div>


                    {/* Terms and Conditions */}
                    <div className="space-y-2 sm:col-span-2">
                        <label className="text-sm text-gray-300">
                            Terms & Conditions
                        </label>

                        <Textarea
                            name="termsAndConditions"
                            value={formData.termsAndConditions}
                            onChange={handleChange}
                            rows={3}
                            className="bg-[#09090B]/70 border-white/15 text-white resize-none"
                        />
                    </div>

                </div>


                <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2">

                    <Button
                        variant="outline"
                        onClick={() => setOpen(false)}
                        className="border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white"
                    >
                        Cancel
                    </Button>

                    <Button
                        onClick={handleUpdate}
                        disabled={loading}
                        className="bg-purple-600 hover:bg-purple-700 text-white"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Updating...
                            </>
                        ) : (
                            "Save Changes"
                        )}
                    </Button>

                </DialogFooter>

            </DialogContent>

        </Dialog>
    );
}
