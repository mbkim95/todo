import * as React from "react"
import { Separator as SeparatorPrimitive } from "radix-ui"

import { cn } from "../../lib/utils.ts"

function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "bg-border shrink-0 storage-[orientation=horizontal]:h-px storage-[orientation=horizontal]:w-full storage-[orientation=vertical]:h-full storage-[orientation=vertical]:w-px",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
