import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "@radix-ui/react-slot"

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:border-[#d8a1ff] focus-visible:ring-[3px] focus-visible:ring-[#d8a1ff]/50 aria-invalid:border-[#862e4b] aria-invalid:ring-[#862e4b]/20  [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-[#9673ff] text-[#f4f4f8] [a&]:hover:bg-[#9673ff]/90",
        secondary:
          "bg-[#201d38] text-[#f4f4f8] [a&]:hover:bg-[#201d38]/90",
        destructive:
          "bg-[#862e4b] text-white focus-visible:ring-[#862e4b]/20   [a&]:hover:bg-[#862e4b]/90",
        outline:
          "border-[#d5d0ff28] text-[#f4f4f8] [a&]:hover:bg-[#201d38] [a&]:hover:text-[#f4f4f8]",
        ghost: "[a&]:hover:bg-[#201d38] [a&]:hover:text-[#f4f4f8]",
        link: "text-[#9673ff] underline-offset-4 [a&]:hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span"

  return (
    <Comp
      data-slot="badge [&]:[display:inline-flex] [&]:[gap:6px] [&]:[align-items:center] [&]:[padding:4px_9px] [&]:[border:1px_solid_#bfd9ed36] [&]:[border-radius:999px] [&]:[background:#2b2340] [&]:[color:#f0dbff] [&]:[font-size:12px] [&]:[line-height:1.35] [&]:[font-weight:800] [&]:[white-space:nowrap] [&_i]:[width:6px] [&_i]:[height:6px] [&_i]:[border-radius:50%] [&_i]:[background:currentColor] [&.positive]:[background:#102d2b] [&.positive]:[color:#a9f3dc] [&.positive]:[border-color:#79e4c64a] [&.negative]:[background:#422436] [&.negative]:[color:#ffd1dc] [&.negative]:[border-color:#fba8bd50] [&[data-slot=badge]]:[background:#2b2340] [&[data-slot=badge]]:[color:#f0dbff] [&.positive[data-slot=badge]]:[background:#102d2b] [&.positive[data-slot=badge]]:[color:#a9f3dc] [&.negative[data-slot=badge]]:[background:#422436] [&.negative[data-slot=badge]]:[color:#ffd1dc]"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
