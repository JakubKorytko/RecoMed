#!/usr/bin/env node
import { transformSync } from '@babel/core';
import fs from 'fs';
import path from 'path';

type CompilerLocation = {
  start: { line: number; column: number };
};

type CompilerIssue = {
  message: string;
  where?: CompilerLocation;
};

type CompilerEvent = {
  kind: string;
  fnLoc?: CompilerLocation;
  detail?: {
    reason?: string;
    loc?: CompilerLocation;
  };
};

type FileCheck = {
  status: 'compiled' | 'skipped' | 'failed';
  issues: CompilerIssue[];
};

type FailedFileReport = {
  filePath: string;
  issues: CompilerIssue[];
};

const SOURCE_SUFFIXES = new Set(['.ts', '.tsx']);
const SKIP_FOLDERS = new Set(['.expo', '.git', 'node_modules']);
const ROOT = process.cwd();

function isLikelySource(filePath: string): boolean {
  return SOURCE_SUFFIXES.has(path.extname(filePath));
}

function resolveFiles(targets: string[]): string[] {
  const discovered: string[] = [];
  const stack = targets.map((target) => path.resolve(ROOT, target));

  while (stack.length > 0) {
    const current = stack.pop() as string;
    if (!fs.existsSync(current)) {
      continue;
    }

    const stat = fs.statSync(current);
    if (stat.isFile()) {
      if (isLikelySource(current)) {
        discovered.push(current);
      }
      continue;
    }

    if (!stat.isDirectory()) {
      continue;
    }

    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      if (SKIP_FOLDERS.has(entry.name)) {
        continue;
      }

      stack.push(path.join(current, entry.name));
    }
  }

  return [...new Set(discovered)].sort();
}

function toRelative(filePath: string): string {
  return path.relative(ROOT, filePath) || filePath;
}

function dedupeIssues(issues: CompilerIssue[]): CompilerIssue[] {
  const seen = new Set<string>();
  return issues.filter((issue) => {
    const where = issue.where ? `${issue.where.start.line}:${issue.where.start.column}` : '';
    const token = `${issue.message}|${where}`;
    if (seen.has(token)) {
      return false;
    }
    seen.add(token);
    return true;
  });
}

function renderLocation(issue: CompilerIssue): string {
  return issue.where ? `${issue.where.start.line}:${issue.where.start.column}` : '';
}

function inspectFile(source: string, filePath: string): FileCheck {
  const issues: CompilerIssue[] = [];
  const seen = new Set<string>();
  let emittedSuccess = false;
  let emittedFailure = false;

  try {
    transformSync(source, {
      filename: filePath,
      ast: false,
      code: false,
      babelrc: false,
      configFile: false,
      parserOpts: { plugins: ['typescript', 'jsx'] },
      plugins: [
        [
          'babel-plugin-react-compiler',
          {
            compilationMode: 'infer',
            noEmit: true,
            panicThreshold: 'none',
            logger: {
              logEvent(_filename: string, event: CompilerEvent) {
                if (event.kind === 'CompileSuccess') {
                  emittedSuccess = true;
                  return;
                }

                if (event.kind !== 'CompileError' || !event.detail?.reason) {
                  return;
                }

                emittedFailure = true;
                const where = event.detail.loc ?? event.fnLoc;
                const token = `${event.detail.reason}|${where ? `${where.start.line}:${where.start.column}` : ''}`;

                if (seen.has(token)) {
                  return;
                }

                seen.add(token);
                issues.push({
                  message: event.detail.reason,
                  where,
                });
              },
            },
          },
        ],
      ],
    });
  } catch (error) {
    emittedFailure = true;
    issues.push({
      message: error instanceof Error ? error.message : String(error),
    });
  }

  if (emittedFailure) {
    return { status: 'failed', issues: dedupeIssues(issues) };
  }

  if (emittedSuccess) {
    return { status: 'compiled', issues: [] };
  }

  return { status: 'skipped', issues: [] };
}

function printCheck(filePath: string, check: FileCheck): void {
  const shortPath = toRelative(filePath);

  if (check.status === 'compiled') {
    console.log(`COMPILED  ${shortPath}`);
    return;
  }

  if (check.status === 'skipped') {
    console.log(`SKIPPED   ${shortPath} (no components or hooks)`);
    return;
  }

  console.log(`FAILED    ${shortPath}`);
  for (const issue of check.issues) {
    const where = renderLocation(issue);
    const prefix = where ? `${shortPath}:${where}` : shortPath;
    console.error(`${prefix}: ${issue.message}`);
  }
}

function printFailureDigest(failures: FailedFileReport[]): void {
  if (failures.length === 0) {
    return;
  }

  console.log();
  console.log('Failed files:');

  for (const failure of failures) {
    const shortPath = toRelative(failure.filePath);
    console.log(`- ${shortPath}`);
    for (const issue of failure.issues) {
      const where = renderLocation(issue);
      const location = where ? `${shortPath}:${where}` : shortPath;
      console.log(`  - ${location}: ${issue.message}`);
    }
  }
}

function main(): void {
  const rawArgs = process.argv.slice(2);
  const quiet = rawArgs.includes('--quiet');
  const args = rawArgs.filter((arg: string) => arg !== '--quiet');

  if (args.length === 0) {
    console.error(
      'Usage: npm run react-compiler -- [--quiet] <file|dir> [more files/dirs...]',
    );
    process.exit(1);
  }

  const files = resolveFiles(args);
  if (files.length === 0) {
    console.error('No .ts or .tsx files found in the provided paths.');
    process.exit(1);
  }

  const totals = { compiled: 0, skipped: 0, failed: 0 };
  const failures: FailedFileReport[] = [];

  for (const filePath of files) {
    const check = inspectFile(fs.readFileSync(filePath, 'utf8'), filePath);
    totals[check.status] += 1;
    if (!quiet || check.status === 'failed') {
      printCheck(filePath, check);
    }

    if (check.status === 'failed') {
      failures.push({
        filePath,
        issues: check.issues,
      });
    }
  }

  printFailureDigest(failures);
  if (!quiet || totals.failed > 0) {
    console.log();
    console.log(
      `Summary: ${totals.compiled} compiled, ${totals.skipped} skipped, ${totals.failed} failed.`,
    );
  }

  process.exit(totals.failed > 0 ? 1 : 0);
}

main();
