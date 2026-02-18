import { Response } from "express";

export function success(
  response: Response,
  data?: unknown,
  message: string = "Success",
) {
  return response.status(200).json({
    success: true,
    message,
    data,
  });
}

export function created(
  response: Response,
  data?: unknown,
  message: string = "Success",
) {
  return response.status(201).json({
    success: true,
    message,
    data,
  });
}

export function error(
  response: Response,
  message: string = "error",
  status: number = 500,
) {
  return response.status(status).json({
    success: false,
    message,
  });
}

export function badRequest(
  response: Response,
  message: string = "Bad Request",
) {
  return response.status(400).json({
    success: false,
    message,
  });
}

export function notFound(response: Response, message: string = "Not Found") {
  return response.status(404).json({
    success: false,
    message,
  });
}

export function unauthorized(
  response: Response,
  message: string = "Unauthorized",
) {
  return response.status(401).json({
    success: false,
    message,
  });
}
