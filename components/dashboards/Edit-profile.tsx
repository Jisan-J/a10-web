
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Pencil } from "lucide-react";
import { updateProfile } from "@/lib/action/curd-action";

type EditProfileDialogProps = {
  user: {
    name?: string;
    image?: string | null;
    email?: string;
  };
};

export default function EditProfileDialog({
  user,
}: EditProfileDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user.email) {
      toast.error("Your account email is unavailable.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const image = String(formData.get("image") || "").trim();

    if (!name) {
      toast.error("Please enter your name.");
      return;
    }

    setSaving(true);
    try {
      await updateProfile({ email: user.email, name, image });
      toast.success("Profile updated.");
      setOpen(false);
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="border-white/15 bg-white/5 text-white hover:bg-white/10"
        >
          <Pencil className="w-4 h-4 mr-2" />
          Edit Profile
        </Button>
      </DialogTrigger>

      <DialogContent className="glass text-white sm:max-w-md my-5 [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">

        <DialogHeader>
          <DialogTitle className="text-xl">
            Edit Profile
          </DialogTitle>

          <DialogDescription className="text-[#A1A1AA]">
            Update your personal profile information.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-5" onSubmit={handleSubmit}>

          {/* Profile Image */}
          <div className="flex flex-col items-center gap-3">

            <Avatar className="w-20 h-20 rounded-xl border border-white/20">
              <AvatarImage
                src={user?.image || "https://cdn.pixabay.com/photo/2023/05/02/10/35/avatar-7964945_1280.png"}
                alt="Profile"
                className="object-cover"
              />

              <AvatarFallback className="rounded-xl bg-purple-600 text-white text-xl">
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>

            <p className="text-xs text-[#A1A1AA]">
              Profile Picture
            </p>

          </div>

          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>

            <Input
              id="name"
              name="name"
              defaultValue={user?.name || ""}
              placeholder="Enter your full name"
              className="bg-white/5 border-white/15 text-white placeholder:text-gray-500 focus-visible:ring-purple-500"
            />
          </div>
          {/* Image URL */}
          <div className="space-y-2">
            <Label htmlFor="image">Profile Image URL</Label>

            <Input
              id="image"
              name="image"
              defaultValue={user?.image || ""}
              placeholder="Enter your image URL"
              className="bg-white/5 border-white/15 text-white placeholder:text-gray-500 focus-visible:ring-purple-500"
            />
          </div>

         

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">

            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="border-white/15 bg-transparent text-white hover:bg-white/10"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={saving}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              {saving ? "Saving..." : "Save Changes"}
            </Button>

          </div>

        </form>
      </DialogContent>
    </Dialog>
  );
}
