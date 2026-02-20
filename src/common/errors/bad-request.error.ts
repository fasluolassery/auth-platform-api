import { HTTP_STATUS } from "../constants/http-status.constant";
import { BaseError } from "./base-error.error";

export class BadRequestError extends BaseError {
  constructor(message: string = "Bad Request", details?: unknown) {
    super(message, HTTP_STATUS.BAD_REQUEST, "BAD_REQUEST", details);
  }
}
