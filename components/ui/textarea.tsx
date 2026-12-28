import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-md border border-[#d5d0ff28] bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-[#b8b7cc] focus-visible:border-[#d8a1ff] focus-visible:ring-[3px] focus-visible:ring-[#d8a1ff]/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-[#862e4b] aria-invalid:ring-[#862e4b]/20 md:text-sm  ",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
