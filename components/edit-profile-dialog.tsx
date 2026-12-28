
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FiEdit } from "react-icons/fi";
import { updateProfile } from "@/lib/action/curd-action";

type EditProfileDialogProps = {
  name: string;
  image: string;
  email: string;
};

const EditProfile = ({
  name,
  image,
  email,
}: EditProfileDialogProps) => {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: name,
    image: image,
  });

  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await updateProfile({
        name: formData.name,
        image: formData.image,
        email: email,
      });

      setOpen(false);

      // Refresh server component data
      router.refresh();

    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to update profile"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-transparent w-20 mx-auto border border-gray-500 hover:bg-[#9673ff]/20">
          <FiEdit />
          Edit
        </Button>
      </DialogTrigger>

      <DialogContent className="w-[calc(100%-2rem)] sm:max-w-md bg-[#19172b] border border-[#d9ceff2e] text-white rounded-2xl">

        <DialogHeader>
          <DialogTitle className="text-xl">
            Edit Profile
          </DialogTitle>

          <DialogDescription className="text-gray-400">
            Update your profile information below.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-3">

          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>

            <Input
              id="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
              placeholder="Enter your name"
              required
              className="bg-white/5 border-white/15 text-white"
            />
          </div>

          {/* Image */}
          <div className="space-y-2">
            <Label htmlFor="image">Profile Image URL</Label>

            <Input
              id="image"
              type="url"
              value={formData.image}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  image: e.target.value,
                })
              }
              placeholder="Enter image URL"
              className="bg-white/5 border-white/15 text-white"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-400">
              {error}
            </p>
          )}

          {/* Buttons */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">

            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={loading}
              className="border-white/20 bg-transparent text-white hover:bg-white/10"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={loading || !formData.name.trim()}
              className="bg-[#8055e8] hover:bg-[#7044d6]"
            >
              {loading ? "Saving..." : "Save Changes"}
            </Button>

          </div>
        </form>

      </DialogContent>
    </Dialog>
  );
};

export default EditProfile;
