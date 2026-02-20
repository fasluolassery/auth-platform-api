import { HTTP_STATUS } from "../constants/http-status.constant";
import { BaseError } from "./base-error.error";

export class ConflictError extends BaseError {
  constructor(message: string = "Conflict Error", details?: unknown) {
    super(message, HTTP_STATUS.CONFLICT, "CONFLICT_ERROR", details);
  }
}
