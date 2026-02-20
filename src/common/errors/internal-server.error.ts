import { HTTP_STATUS } from "../constants/http-status.constant";
import { BaseError } from "./base-error.error";

export class InternalServerError extends BaseError {
  constructor(message: string = "Internal Server Error", details?: unknown) {
    super(message, HTTP_STATUS.INTERNAL_SERVER_ERROR, "INTERNAL_SERVER_ERROR", details);
  }
}
