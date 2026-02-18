import express, { Application, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";

import { requestLogger } from "./middlewares/requestLogging";
import { errorHandler } from "./middlewares/errorHandler";

const app: Application = express();

// Middleware
app.use(helmet()); // Add security headers.
app.use(cors()); // Handles cross-origin requests
app.use(express.json()); // Parses JSON body
app.use(requestLogger); // Log the request (Morgan)

// Endpoint for server's health
app.get("/health", (request: Request, response: Response) => {
  response.status(200).json({
    success: true,
    message: "Food Rescue Platform API is running.",
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

app.use(errorHandler); // Catches error

export default app;
