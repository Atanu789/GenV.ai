import Link from "next/link";
import { ArrowRight, Construction } from "lucide-react";
import { Button } from "@/components/ui/button";

const metadata: Record<string, { title: string; description: string }> = {
  library: { title: "Video library", description: "Your rendered videos, reusable scenes, and exports will live here." },
  "brand-kit": { title: "Brand kit", description: "Manage brand-safe backgrounds, fonts, watermarks, and shared defaults." },
  usage: { title: "Usage", description: "Track generation credits, storage, and workspace activity." },
  team: { title: "Team members", description: "Invite collaborators and manage workspace roles." },
  settings: { title: "Settings", description: "Configure workspace preferences, integrations, and notifications." },
};

export default async function WorkspaceSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const page = metadata[section];
  if (!page) return null;
  return <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl place-items-center p-5"><div className="max-w-md text-center"><span className="mx-auto grid size-11 place-items-center rounded-xl border border-white/10 bg-[#111113] text-blue-400"><Construction size={20} /></span><p className="mt-6 text-sm text-blue-400">Coming next</p><h1 className="mt-2 text-3xl font-semibold tracking-tight">{page.title}</h1><p className="mt-4 text-sm leading-6 text-zinc-400">{page.description} The production architecture and navigation are ready for this module.</p><Link className="mt-7 inline-block" href="/generate"><Button>Generate a video <ArrowRight size={15} /></Button></Link></div></div>;
}
