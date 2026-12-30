
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Check, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  approveEquipment,
  deleteEquipment,
} from "@/lib/action/curd-action";

import { EquipmentDataType } from "@/lib/eqtype";

export function PendingEquipmentTable({
  equipments,
}: {
  equipments: EquipmentDataType[];
}) {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleApprove = async (id: string) => {
    setLoadingId(id);

    try {
      await approveEquipment(id);

      toast.success("Equipment approved successfully!");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to approve equipment."
      );
    } finally {
      setLoadingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this equipment listing permanently?")) {
      return;
    }

    setLoadingId(id);

    try {
      await deleteEquipment(id);

      toast.success("Equipment listing deleted.");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete equipment."
      );
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <Card className="glass text-white rounded-[18px] [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">

      <CardHeader>
        <CardTitle className="text-xl">
          Pending Equipment Posts
        </CardTitle>

        <CardDescription className="text-[#A1A1AA]">
          Review and manage equipment submitted by owners.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <Table>

            <TableHeader>
              <TableRow className="border-white/15 hover:bg-transparent">
                <TableHead className="text-[#A1A1AA]">Equipment</TableHead>
                <TableHead className="text-[#A1A1AA]">Owner</TableHead>
                <TableHead className="text-[#A1A1AA]">Category</TableHead>
                <TableHead className="text-[#A1A1AA]">Price</TableHead>
                <TableHead className="text-[#A1A1AA] text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {equipments.map((item, index) => {
                const itemId = item?._id

                return (
                  <TableRow
                    key={itemId ?? `pending-equipment-${index}`}
                    className="border-white/10 hover:bg-white/5"
                  >

                  {/* Equipment */}
                  <TableCell>
                    <Link
                      href={itemId ? `/equipment/${itemId}` : "/equipment"}
                      className="flex min-w-[220px] items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                    >
                      <Image
                        src={item?.seller?.image || "/images/gear-0.webp"}
                        alt={item?.name || "Equipment"}
                        width={48}
                        height={48}
                        className="w-12 h-12 rounded-lg object-cover border border-white/10"
                      />

                      <div>
                        <p className="text-white font-medium">
                          {item?.name || "Equipment"}
                        </p>

                        

                        <p className="text-xs font-semibold text-purple-300">
                          View details
                        </p>
                      </div>
                    </Link>
                  </TableCell>

                  {/* Owner */}
                  <TableCell>
                    <div className="min-w-[170px]">

                      <p className="text-white font-medium">
                        {item?.seller?.name}
                      </p>

                      <p className="text-xs text-[#A1A1AA]">
                        {item?.seller?.email}
                      </p>

                    </div>
                  </TableCell>

                  {/* Category */}
                  <TableCell>
                    <span className="text-sm text-[#C4B5FD]">
                      {item?.category || "Uncategorized"}
                    </span>
                  </TableCell>

                  {/* Price */}
                  <TableCell>
                    <p className="text-white font-semibold">
                      ৳{item?.price || "0"}
                    </p>

                    <p className="text-xs text-[#A1A1AA]">
                      / {item?.fileType || "N/A"}
                    </p>
                  </TableCell>

                  {/* Actions */}
                  <TableCell>
                    <div className="flex justify-end gap-2 min-w-[180px]">

                      <Button
                        size="sm"
                        disabled={!itemId || loadingId === itemId}
                        onClick={() => itemId && handleApprove(itemId)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white"
                      >
                        <Check className="w-4 h-4 mr-1" />
                        {loadingId === itemId ? "Processing..." : "Approve"}
                      </Button>

                      <Button
                        size="sm"
                        variant="destructive"
                        disabled={!itemId || loadingId === itemId}
                        onClick={() => itemId && handleDelete(itemId)}
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
                      </Button>

                    </div>
                  </TableCell>

                  </TableRow>
                )
              })}
            </TableBody>

          </Table>

          {equipments.length === 0 && (
            <div className="py-12 text-center text-[#A1A1AA]">
              No pending equipment found.
            </div>
          )}

        </div>
      </CardContent>
    </Card>
  );
}
