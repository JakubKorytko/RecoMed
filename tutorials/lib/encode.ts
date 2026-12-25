import { execFileSync } from 'child_process';
import fs from 'fs';

interface Job {
  raw: string;
  target: string;
  skipMs: number;
}

/** Cuts the sign-in off the raw recording and compresses it for the app bundle. */
function encode({ raw, target, skipMs }: Job) {
  const trim = ['-ss', (skipMs / 1000).toFixed(2)];
  const video = ['-c:v', 'libx264', '-pix_fmt', 'yuv420p'];
  const quality = ['-preset', 'veryslow', '-tune', 'stillimage', '-crf', '28'];

  execFileSync('ffmpeg', [
    '-y',
    '-loglevel',
    'error',
    ...trim,
    '-i',
    raw,
    ...video,
    ...quality,
    '-movflags',
    '+faststart',
    target,
  ]);
  fs.rmSync(raw);
}

export default encode;
