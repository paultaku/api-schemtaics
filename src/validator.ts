import { z } from "zod";

/**
 * Generic API response Zod schema
 * Used for validating the basic structure of API responses
 */
export const ApiResponseSchema = z.object({
  status: z.string().describe("API response status"),
  data: z.any().describe("API response data content"),
});

/**
 * Type inferred from ApiResponseSchema
 */
export type ApiResponse = z.infer<typeof ApiResponseSchema>;

/**
 * Function to validate API responses
 * @param response Response object to validate
 * @returns Validation result, returns parsed data on success, throws ZodError on failure
 */
export function validateApiResponse(response: unknown): ApiResponse {
  return ApiResponseSchema.parse(response);
}

/**
 * Safe function to validate API responses
 * @param response Response object to validate
 * @returns Validation result with success flag and parsed data or error message
 */
export function safeValidateApiResponse(response: unknown): {
  success: boolean;
  data?: ApiResponse;
  error?: string;
} {
  const result = ApiResponseSchema.safeParse(response);

  if (result.success) {
    return {
      success: true,
      data: result.data,
    };
  } else {
    return {
      success: false,
      error: result.error.message,
    };
  }
}

/**
 * Interface reserved for future auto-generation of Zod schemas from Swagger spec
 */
export interface SwaggerSchemaGenerator {
  /**
   * Generate Zod schema from Swagger model definition
   * @param modelName Model name
   * @param modelDefinition Swagger model definition
   * @returns Generated Zod schema
   */
  generateSchemaFromModel(
    modelName: string,
    modelDefinition: any
  ): z.ZodSchema<any>;

  /**
   * Generate request validation schema from Swagger path definition
   * @param path Swagger path definition
   * @returns Generated request validation schema
   */
  generateRequestSchema(path: any): z.ZodSchema<any>;

  /**
   * Generate response validation schema from Swagger path definition
   * @param path Swagger path definition
   * @returns Generated response validation schema
   */
  generateResponseSchema(path: any): z.ZodSchema<any>;
}
