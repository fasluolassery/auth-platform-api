import { HTTP_STATUS } from "../constants/http-status.constant";
import { BaseError } from "./base-error.error";

export class UnauthorizedError extends BaseError {
  constructor(message: string = "Unauthorized", details?: unknown) {
    super(message, HTTP_STATUS.UNAUTHORIZED, "UNAUTHORIZED", details);
  }
}
