
"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type Role = "admin" | "owner" | "customer";

type Props = {
  role: Role;
};

export default function RoleChangeDialog({ role }: Props) {
  const [open, setOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role>(role);

  const handleRoleChange = (value: Role) => {
    setSelectedRole(value);
    setOpen(true);
  };

  const handleConfirm = () => {
    // Add your role update functionality here.
    console.log("New role:", selectedRole);

    setOpen(false);
  };

  return (
    <>
      <Select
        value={role}
        onValueChange={handleRoleChange}
      >
        <SelectTrigger className="w-[130px] border-white/15 bg-[#9673ff]/20 text-[#F4F4F5]">
          <SelectValue placeholder="Select role" />
        </SelectTrigger>

        <SelectContent className="glass text-white [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">
          <SelectItem value="owner">Owner</SelectItem>
          <SelectItem value="customer">Customer</SelectItem>
        </SelectContent>
      </Select>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent className="glass text-white [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">

          <AlertDialogHeader>
            <AlertDialogTitle>
              Confirm Role Change?
            </AlertDialogTitle>

            <AlertDialogDescription className="text-[#A1A1AA]">
              Are you sure you want to change this user&apos;s role from{" "}
              <span className="font-semibold text-purple-300">
                {role}
              </span>{" "}
              to{" "}
              <span className="font-semibold text-[#d8b4fe]">
                {selectedRole}
              </span>
              ?
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel className="border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white">
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={handleConfirm}
              className="bg-purple-600 text-white hover:bg-purple-700"
            >
              Confirm Change
            </AlertDialogAction>
          </AlertDialogFooter>

        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
