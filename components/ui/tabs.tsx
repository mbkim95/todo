"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn } from "../../lib/utils.ts"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        "group/tabs flex gap-2 storage-[orientation=horizontal]:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "rounded-lg p-[3px] group-storage-[orientation=horizontal]/tabs:h-9 storage-[variant=line]:rounded-none group/tabs-list text-muted-foreground inline-flex w-fit items-center justify-center group-storage-[orientation=vertical]/tabs:h-fit group-storage-[orientation=vertical]/tabs:flex-col",
  {
    variants: {
      variant: {
        default: "bg-muted",
        line: "gap-1 bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function TabsList({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring text-foreground/60 hover:text-foreground dark:text-muted-foreground dark:hover:text-foreground relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-all group-storage-[orientation=vertical]/tabs:w-full group-storage-[orientation=vertical]/tabs:justify-start focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 group-storage-[variant=default]/tabs-list:storage-[state=active]:shadow-sm group-storage-[variant=line]/tabs-list:storage-[state=active]:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-storage-[variant=line]/tabs-list:bg-transparent group-storage-[variant=line]/tabs-list:storage-[state=active]:bg-transparent dark:group-storage-[variant=line]/tabs-list:storage-[state=active]:border-transparent dark:group-storage-[variant=line]/tabs-list:storage-[state=active]:bg-transparent",
        "storage-[state=active]:bg-background dark:storage-[state=active]:text-foreground dark:storage-[state=active]:border-input dark:storage-[state=active]:bg-input/30 storage-[state=active]:text-foreground",
        "after:bg-foreground after:absolute after:opacity-0 after:transition-opacity group-storage-[orientation=horizontal]/tabs:after:inset-x-0 group-storage-[orientation=horizontal]/tabs:after:bottom-[-5px] group-storage-[orientation=horizontal]/tabs:after:h-0.5 group-storage-[orientation=vertical]/tabs:after:inset-y-0 group-storage-[orientation=vertical]/tabs:after:-right-1 group-storage-[orientation=vertical]/tabs:after:w-0.5 group-storage-[variant=line]/tabs-list:storage-[state=active]:after:opacity-100",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
