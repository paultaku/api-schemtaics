export async function parseSwagger(sourcePath: string): Promise<unknown> {
  throw new Error(
    `parseSwagger not implemented yet. Received sourcePath: ${sourcePath}`
  );
}

type Language = "ts" | "js";

interface GenerateCodeOptions {
  spec: unknown;
  outputDir: string;
  templatePath: string;
  language: Language;
}

export async function generateCode(
  options: GenerateCodeOptions
): Promise<void> {
  const { outputDir, templatePath, language } = options;
  throw new Error(
    `generateCode not implemented yet. outputDir=${outputDir}, templatePath=${templatePath}, language=${language}`
  );
}
