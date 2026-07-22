import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium", {
  variants: {
    status: {
      DRAFT: "border-white/10 bg-white/5 text-zinc-400",
      QUEUED: "border-amber-400/20 bg-amber-400/10 text-amber-300",
      PROCESSING: "border-blue-400/20 bg-blue-400/10 text-blue-300",
      READY: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
      FAILED: "border-red-400/20 bg-red-400/10 text-red-300",
      default: "border-white/10 bg-white/5 text-zinc-400",
    },
  },
  defaultVariants: { status: "default" },
});

export function Badge({ className, status, children }: React.PropsWithChildren<VariantProps<typeof badgeVariants> & { className?: string }>) {
  return <span className={cn(badgeVariants({ status }), className)}>{children}</span>;
}
