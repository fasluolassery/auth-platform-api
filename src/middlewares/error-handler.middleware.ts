import type { NextFunction, Request, Response } from "express";
import { HTTP_STATUS } from "../common/constants/http-status.constant";
import { BaseError } from "../common/errors";

interface ErrorResponse {
  success: boolean;
  message: string;
  code: string;
  details?: unknown;
}

export const errorHandlerMiddleware = (
  err: unknown,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
) => {
  let statuscode: number = HTTP_STATUS.INTERNAL_SERVER_ERROR;
  let message = "Internal Server Error";
  let code = "INTERNAL_SERVER_ERROR";
  let details: unknown;

  if (err instanceof BaseError) {
    statuscode = err.statusCode;
    message = err.message;
    code = err.code;
    details = err.details;
  } else if (err instanceof Error) {
    message = err.message;
  }

  const response: ErrorResponse = {
    success: false,
    message,
    code,
    details,
  };

  console.error({
    message,
    code,
    statuscode,
    method: req.method,
    path: req.originalUrl,
  });

  res.status(statuscode).json(response);
};
