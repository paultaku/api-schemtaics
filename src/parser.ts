import SwaggerParser from "@apidevtools/swagger-parser";
import { OpenAPI } from "openapi-types";

/**
 * Parse Swagger/OpenAPI specification files
 * Supports YAML and JSON formats
 *
 * @param filePath - Path to the Swagger/OpenAPI specification file
 * @returns Parsed OpenAPI specification object
 * @throws If the specification is invalid or cannot be read
 */
export async function parseSwagger(
  filePath: string
): Promise<OpenAPI.Document> {
  // Validate input parameters
  if (!filePath || typeof filePath !== "string") {
    throw new Error("filePath is required and must be a string");
  }

  if (filePath.trim() === "") {
    throw new Error("filePath cannot be an empty string");
  }

  try {
    // Use SwaggerParser to load and validate the specification
    // The validate method automatically handles YAML and JSON formats
    const api = await SwaggerParser.validate(filePath);

    // Ensure the returned specification is a valid OpenAPI document
    if (!api || typeof api !== "object") {
      throw new Error("Parsed specification is not a valid object");
    }

    return api as OpenAPI.Document;
  } catch (error: unknown) {
    // Improved error handling with more detailed error messages
    let errorMessage = "Unknown error";

    if (error instanceof Error) {
      errorMessage = error.message;
    } else if (typeof error === "string") {
      errorMessage = error;
    } else if (error && typeof error === "object" && "message" in error) {
      errorMessage = String((error as any).message);
    }

    // Provide more specific error messages based on error type
    if (errorMessage.includes("ENOENT")) {
      throw new Error(`File not found: ${filePath}`);
    } else if (errorMessage.includes("EACCES")) {
      throw new Error(
        `Cannot access file: ${filePath} (insufficient permissions)`
      );
    } else if (errorMessage.includes("parse")) {
      throw new Error(`File format error: ${filePath} - ${errorMessage}`);
    } else if (errorMessage.includes("validation")) {
      throw new Error(
        `Swagger/OpenAPI specification validation failed: ${filePath} - ${errorMessage}`
      );
    } else {
      throw new Error(
        `Failed to parse Swagger/OpenAPI specification: ${filePath} - ${errorMessage}`
      );
    }
  }
}

/**
 * Check if a file is a valid Swagger/OpenAPI specification
 *
 * @param filePath - Path to the file to check
 * @returns true if the specification is valid, false otherwise
 */
export async function isValidSwagger(filePath: string): Promise<boolean> {
  try {
    await parseSwagger(filePath);
    return true;
  } catch {
    return false;
  }
}

/**
 * Get basic information from a Swagger/OpenAPI specification
 *
 * @param filePath - Path to the specification file
 * @returns Object containing basic information like title, version, description, etc.
 */
export async function getSwaggerInfo(filePath: string): Promise<{
  title: string;
  version: string;
  description?: string;
  openapi?: string;
  swagger?: string;
}> {
  const api = await parseSwagger(filePath);

  return {
    title: api.info?.title || "Unnamed API",
    version: api.info?.version || "Unknown version",
    description: api.info?.description,
    openapi: (api as any).openapi,
    swagger: (api as any).swagger,
  };
}
