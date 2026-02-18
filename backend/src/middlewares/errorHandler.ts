import { Request, Response, NextFunction } from "express";
import { error } from "../utils/apiResponse";

export function errorHandler(
  err: any,
  request: Request,
  response: Response,
  next: NextFunction,
) {
  const statusCode: number = Number(err.statusCode) || 500;
  const message: string = err.message || "Internal Server Error";

  if (process.env.NODE_ENV === "development") {
    console.error(err);
  }
  return error(response, message, statusCode);
}
