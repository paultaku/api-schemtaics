import { mkdirSync, existsSync } from "fs";
import { dirname } from "path";

/**
 * Recursively creates a directory if it doesn't exist
 * @param dirPath The directory path to create
 */
export function ensureDirSync(dirPath: string): void {
  if (existsSync(dirPath)) {
    return;
  }

  ensureDirSync(dirname(dirPath));

  mkdirSync(dirPath);
}
