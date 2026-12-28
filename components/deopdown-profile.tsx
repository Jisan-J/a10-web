"use client"

import {
    CreditCardIcon,
    LogOutIcon,
    SettingsIcon,
    UserIcon,
} from "lucide-react"
import {
    Avatar,
    AvatarBadge,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { signOut, useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LogOutDialog from "./logout-dialog"
import { getDashboardPath } from "@/lib/roles"

export default function DropdownProfile() {
    const router = useRouter();
    const [open, setOpen] = useState(false);

    const handleLogout = async () => {
        await signOut();
        router.push("/");
        router.refresh();
    };
    const { data: session, isPending } = useSession();

    const userName = session?.user?.name;
    const userEmail = session?.user?.email;
    const userImage = session?.user?.image;
    const userRole = session?.user?.role;

    return (
        <DropdownMenu open={open} onOpenChange={setOpen}>
            <DropdownMenuTrigger asChild>

                <Avatar className="cursor-pointer">
                    <AvatarImage src={`${userImage}`} alt="Profile" referrerPolicy="no-referrer" />
                    <AvatarFallback>{userName?.slice(0,2).toUpperCase()}</AvatarFallback>
                </Avatar>
{/*                 <Button >{userName}</Button>
 */}             
                
            </DropdownMenuTrigger>
            <DropdownMenuContent className="mx-2 bg-[linear-gradient(145deg,#ffffff12,#a78bfa16)] shadow-[inset_0_1px_0_#ffffff1a] backdrop-blur-[16px] ">
                <DropdownMenuItem onSelect={() => setOpen(false)} >
                    <Link href={"/profile"} className="flex justify-center items-center gap-2">
                    <UserIcon />
                    Profile
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild onSelect={() => setOpen(false)}>
                    <Link href={getDashboardPath(userRole)} className="flex items-center gap-2">
                        <CreditCardIcon />
                        Dashboard
                    </Link>
                </DropdownMenuItem>
             
                <DropdownMenuSeparator />
               
                   <LogOutDialog></LogOutDialog>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
