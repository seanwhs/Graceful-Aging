import * as React from "react";
import { cn } from "@/lib/utils";
export const Input = ({ className, ...p }: React.ComponentProps<"input">) => <input className={cn("flex h-11 w-full rounded-full border bg-card px-4 text-base shadow-sm placeholder:text-muted-foreground", className)} {...p} />;
