import Link from "next/link";
import { ArrowUpRight, HardDrive, Plus, Video } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { requireAuthenticatedUser } from "@/lib/auth/user";
import { container } from "@/lib/container";
import { formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const user = await requireAuthenticatedUser();
  const projects = await container.projects.listByUser(user.id);
  const firstName = user.name.split(/\s+/)[0] || "Creator";

  return <div className="mx-auto max-w-7xl space-y-8 p-5 sm:p-8">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm text-zinc-500">{user.workspace}</p><h1 className="mt-1 text-2xl font-semibold tracking-tight">Good afternoon, {firstName}.</h1></div><Link href="/generate"><Button><Plus size={16} /> New video</Button></Link></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric icon={<Video size={17} />} label="Projects" value={String(projects.length)} detail="In your current workspace" /><Metric icon={<HardDrive size={17} />} label="Storage" value="Provider hosted" detail="Finished MP4s are delivered by HeyGen" /><Metric icon={<ArrowUpRight size={17} />} label="Rendering" value="HeyGen" detail="Real avatar-video provider" /><Metric icon={<Video size={17} />} label="Queue" value={projects.some((project) => project.status === "PROCESSING") ? "Active" : "Ready"} detail="Provider status updates automatically" /></div>
    <section><div className="mb-4 flex items-center justify-between"><div><h2 className="font-medium">Recent projects</h2><p className="mt-1 text-sm text-zinc-500">Continue your current video work.</p></div><Link className="text-sm text-blue-400 hover:text-blue-300" href="/projects">View all</Link></div><Card className="overflow-hidden"><div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left text-sm"><thead className="border-b border-white/10 bg-white/[0.02] text-xs font-medium text-zinc-500"><tr><th className="px-5 py-3">Project</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Duration</th><th className="px-5 py-3">Updated</th></tr></thead><tbody>{projects.length ? projects.slice(0, 5).map((project) => <tr className="border-b border-white/10 last:border-0 hover:bg-white/[0.02]" key={project.id}><td className="px-5 py-4"><Link className="group flex items-center gap-3" href={`/projects/${project.id}`}><span className="grid size-9 place-items-center rounded-md bg-zinc-800 text-zinc-400"><Video size={15} /></span><span><span className="block font-medium group-hover:text-blue-300">{project.title}</span><span className="block pt-0.5 text-xs text-zinc-500">{project.resolution} · Talking avatar</span></span></Link></td><td className="px-5 py-4"><Badge status={project.status}><span className="size-1 rounded-full bg-current" />{project.status[0] + project.status.slice(1).toLowerCase()}</Badge></td><td className="px-5 py-4 text-zinc-400">{displayDuration(project.durationSeconds)}</td><td className="px-5 py-4 text-zinc-400">{formatDate(project.updatedAt)}</td></tr>) : <tr><td className="px-5 py-10 text-center text-sm text-zinc-500" colSpan={4}>No projects yet. Create your first real HeyGen video.</td></tr>}</tbody></table></div></Card></section>
  </div>;
}

function Metric({ icon, label, value, detail }: { icon: React.ReactNode; label: string; value: string; detail: string }) { return <Card className="p-5"><div className="flex items-center justify-between text-zinc-500"><span className="text-sm">{label}</span>{icon}</div><p className="mt-6 text-2xl font-semibold tracking-tight">{value}</p><p className="mt-1 text-xs text-zinc-500">{detail}</p></Card>; }
function displayDuration(seconds: number) { return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`; }
