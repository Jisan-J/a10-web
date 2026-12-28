import * as React from "react"
import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-md border border-[#d5d0ff28] bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-[#9673ff] selection:text-[#f4f4f8] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-[#f4f4f8] placeholder:text-[#b8b7cc] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm ",
        "focus-visible:border-[#d8a1ff] focus-visible:ring-[3px] focus-visible:ring-[#d8a1ff]/50",
        "aria-invalid:border-[#862e4b] aria-invalid:ring-[#862e4b]/20 ",
        className
      )}
      {...props}
    />
  )
}

export { Input }
