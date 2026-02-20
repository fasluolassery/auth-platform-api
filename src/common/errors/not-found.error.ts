import { HTTP_STATUS } from "../constants/http-status.constant";
import { BaseError } from "./base-error.error";

export class NotFoundError extends BaseError {
  constructor(message: string = "Not Found", details?: unknown) {
    super(message, HTTP_STATUS.NOT_FOUND, "NOT_FOUND", details);
  }
}
