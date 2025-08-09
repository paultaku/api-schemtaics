#!/usr/bin/env node

import { Command } from "commander";
import fs from "fs";
import path from "path";

type Language = "ts" | "js";

interface CliOptions {
  source: string;
  output: string;
  template: string;
  lang: Language;
}

interface GenerateCodeOptions {
  spec: unknown;
  outputDir: string;
  templatePath: string;
  language: Language;
}

function resolveAbsolutePath(inputPath: string): string {
  if (!inputPath || typeof inputPath !== "string") return "";
  return path.isAbsolute(inputPath)
    ? path.normalize(inputPath)
    : path.normalize(path.resolve(process.cwd(), inputPath));
}

function assertPathExists(targetPath: string, label: string): void {
  if (!fs.existsSync(targetPath)) {
    throw new Error(`${label} does not exist: ${targetPath}`);
  }
}

function isFile(targetPath: string): boolean {
  try {
    return fs.statSync(targetPath).isFile();
  } catch {
    return false;
  }
}

function isDirectory(targetPath: string): boolean {
  try {
    return fs.statSync(targetPath).isDirectory();
  } catch {
    return false;
  }
}

function ensureDirectoryExists(dirPath: string): void {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

async function loadImplementations(): Promise<{
  parseSwagger: (sourcePath: string) => Promise<unknown> | unknown;
  generateCode: (options: GenerateCodeOptions) => Promise<void> | void;
}> {
  try {
    // 约定实现文件为 src/api.ts → 构建后为 dist/api.js
    const mod: any = await import("./api");
    const { parseSwagger, generateCode } = mod ?? {};
    if (
      typeof parseSwagger !== "function" ||
      typeof generateCode !== "function"
    ) {
      throw new Error("Exported functions are incomplete");
    }
    return { parseSwagger, generateCode };
  } catch (error) {
    const message =
      "Implementation not found: please export `parseSwagger` and `generateCode` from `src/api.ts`, or ensure the build output can be imported from `./api`.";
    throw new Error(message);
  }
}

function validateOptions(raw: Partial<CliOptions>): CliOptions {
  const errors: string[] = [];

  const source = resolveAbsolutePath(String(raw.source ?? ""));
  const output = resolveAbsolutePath(String(raw.output ?? ""));
  const template = resolveAbsolutePath(String(raw.template ?? ""));
  const lang = (String(raw.lang ?? "ts") as Language).toLowerCase() as Language;

  if (!source) errors.push("--source is required");
  if (!output) errors.push("--output is required");
  if (!template) errors.push("--template is required");

  if (lang !== "ts" && lang !== "js") {
    errors.push('--lang must be "ts" or "js"');
  }

  if (errors.length > 0) {
    throw new Error(errors.join("\n"));
  }

  // Path validations
  assertPathExists(source, "source path");
  if (!isFile(source)) {
    throw new Error(`source must be a file: ${source}`);
  }

  assertPathExists(template, "template path");
  if (!isFile(template) && !isDirectory(template)) {
    throw new Error(`template must be a file or a directory: ${template}`);
  }

  // output 允许不存在，自动创建
  const outputDir = isDirectory(output) ? output : path.dirname(output);
  ensureDirectoryExists(outputDir);

  return { source, output, template, lang };
}

async function main(argv: string[]): Promise<void> {
  const program = new Command();

  program
    .name("@paultaku/api-schematic")
    .description("Generate client/server code from Swagger/OpenAPI spec")
    .option("-s, --source <path>", "Swagger/OpenAPI file path (JSON/YAML)")
    .option("-o, --output <path>", "Output path (file or directory)")
    .option("-t, --template <path>", "Template path (file or directory)")
    .option("-l, --lang <type>", "Code language (ts | js)", "ts")
    .helpOption("-h, --help", "Show help");

  program.exitOverride();

  try {
    program.parse(argv);
    const opts = program.opts<CliOptions>();

    const { source, output, template, lang } = validateOptions(opts);

    const { parseSwagger, generateCode } = await loadImplementations();

    const spec = await Promise.resolve(parseSwagger(source));

    await Promise.resolve(
      generateCode({
        spec,
        outputDir: isDirectory(output) ? output : path.dirname(output),
        templatePath: template,
        language: lang,
      })
    );

    // Done
    return;
  } catch (err: any) {
    // Commander or business errors
    const prefix = "[api-schematic]";
    const message = err?.message || String(err);
    console.error(`${prefix} Error: ${message}`);
    process.exitCode = 1;
  }
}

// Handle unhandled errors for stable cross-platform exit
process.on("unhandledRejection", (reason) => {
  console.error("[api-schematic] Unhandled Promise rejection:", reason);
  process.exitCode = 1;
});

process.on("uncaughtException", (error) => {
  console.error("[api-schematic] Uncaught exception:", error);
  process.exitCode = 1;
});

// 仅在作为命令运行时执行
// eslint-disable-next-line @typescript-eslint/no-floating-promises
main(process.argv);
