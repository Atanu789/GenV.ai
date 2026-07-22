import { cn } from "@/lib/utils";

export function Card({ className, children }: React.PropsWithChildren<{ className?: string }>) {
  return <section className={cn("rounded-xl border border-white/10 bg-[#111113]", className)}>{children}</section>;
}
