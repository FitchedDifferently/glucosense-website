"use client";

import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { navigation, siteConfig } from "@/lib/constants";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="right" className="w-80 bg-background/95 backdrop-blur-xl">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 text-left">
            <span className="text-xl font-bold text-teal">G</span>
            <span>{siteConfig.name}</span>
          </SheetTitle>
        </SheetHeader>
        <div className="mt-8 flex flex-col gap-1">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="rounded-lg px-4 py-3 text-base transition-colors hover:bg-muted"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <Separator className="my-6" />
        <div className="flex flex-col gap-3 px-4">
          <Link
            href="/patients"
            onClick={onClose}
            className={buttonVariants({ variant: "outline", className: "w-full" })}
          >
            Download App
          </Link>
          <Link
            href="/contact"
            onClick={onClose}
            className={buttonVariants({ className: "w-full" })}
          >
            Schedule Demo
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
