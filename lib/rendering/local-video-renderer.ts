import { execFile } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import type { VideoProject } from "@/lib/domain/video";

const execFileAsync = promisify(execFile);

export async function renderLocalPromptVideo(project: VideoProject, jobId: string) {
  const outputDir = path.join(process.cwd(), "public", "generated");
  await mkdir(outputDir, { recursive: true });

  const textFile = path.join(outputDir, `${jobId}.txt`);
  const outputFile = path.join(outputDir, `${jobId}.mp4`);
  await writeFile(textFile, formatPromptText(project), "utf8");

  const duration = Math.min(12, Math.max(4, Math.ceil(project.durationSeconds / 12)));
  const fontFile = getFontFile();
  const textFileForFilter = toFfmpegPath(path.relative(process.cwd(), textFile));
  const title = "GenV.ai local render";
  const filter = [
    `drawtext=fontfile='${fontFile}':text='${title}':fontcolor=white:fontsize=50:x=70:y=82`,
    `drawtext=fontfile='${fontFile}':textfile='${textFileForFilter}':fontcolor=0x93c5fd:fontsize=30:x=70:y=185:line_spacing=12`,
    "drawbox=x=56:y=60:w=1168:h=600:color=white@0.08:t=2",
  ].join(",");

  await execFileAsync("ffmpeg", [
    "-y",
    "-f",
    "lavfi",
    "-i",
    `color=c=0x09090b:s=1280x720:d=${duration}`,
    "-f",
    "lavfi",
    "-i",
    `sine=frequency=440:duration=${duration}`,
    "-vf",
    filter,
    "-shortest",
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "-c:a",
    "aac",
    "-movflags",
    "+faststart",
    outputFile,
  ]);

  return `/generated/${jobId}.mp4`;
}

function formatPromptText(project: VideoProject) {
  const script = project.script.replace(/\s+/g, " ").trim();
  const clipped = script.length > 320 ? `${script.slice(0, 317)}...` : script;
  const lines = wrapText(clipped, 54).slice(0, 9);
  return [`Project: ${project.title}`, "", ...lines].join("\n");
}

function wrapText(value: string, width: number) {
  const words = value.split(" ");
  const lines: string[] = [];
  let line = "";

  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > width && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }

  if (line) lines.push(line);
  return lines;
}

function getFontFile() {
  if (os.platform() === "win32") return "C\\:/Windows/Fonts/arial.ttf";
  return "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf";
}

function toFfmpegPath(value: string) {
  return value.replaceAll(path.sep, "/");
}
