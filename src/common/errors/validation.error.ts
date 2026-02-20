import { HTTP_STATUS } from "../constants/http-status.constant";
import { BaseError } from "./base-error.error";

export class ValidationError extends BaseError {
  constructor(message: string = "Validation Error", details?: unknown) {
    super(message, HTTP_STATUS.BAD_REQUEST, "VALIDATION_ERROR", details);
  }
}
