import { AppError } from "../utils/app-error.js";
import config from "../config/env/index.js";

const handleCastErrorDB = (err) => {
  const message = `Invalid ${err.path}: ${err.value}.`;
  return new AppError(message, 400);
};

const handleDuplicateFieldsDB = (err) => {
  console.log(err);
  const match = err.message ? err.message.match(/(["'])(\\?.)*?\1/) : null;
  const value = match ? match[0] : 'duplicate value';
  const message = `Duplicate field, value: ${value}. Please use another value!`;
  return new AppError(message, 409);
};

const handleValidationErrorDB = (err) => {
  const errors = Object.values(err.errors).map((el) => el.message);
  const message = `Invalid input data. ${errors.join(". ")}`;
  return new AppError(message, 400);
};

const handleJWTError = () =>
  new AppError("Invalid token. Please log in again!", 401);

const handleJWTExpiredError = () =>
  new AppError("Your token has expired! Please log in again.", 401);


const sendErrorDev = (err, res) => {
  res.status(err.statusCode).json({
    status: err.status,
    error: err,
    message: err.message,
    stack: err.stack,
  });
};

const sendErrorProd = (err, res) => {
  console.log(err);
  
  if (err.isOperational) {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  } else {
    console.error("ERROR 💥", err);

    res.status(500).json({
      status: "error",
      message: "Something went wrong!",
    });
  }
};


export const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  if (config.env === "development") {
    sendErrorDev(err, res);
  } else if (config.env  === "production") {

    let error = JSON.parse(JSON.stringify(err));
    error.message = err.message;
    error.name = err.name; 

    if (err.name === "CastError") error = handleCastErrorDB(err);
    if (err.code === 11000) error = handleDuplicateFieldsDB(err);
    if (err.name === "ValidationError") error = handleValidationErrorDB(err);
    if (err.name === "JsonWebTokenError") error = handleJWTError();
    if (err.name === "TokenExpiredError") error = handleJWTExpiredError();

    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
      error = new AppError("Malformed JSON in request body", 400);
    }

    if (
      err.name === "MongoNetworkError" ||
      err.name === "MongooseServerSelectionError"
    ) {
      error = new AppError("Database unreachable. Please try again later.", 503);
    }

    if (err.code && typeof err.code === 'string' && err.code.startsWith("LIMIT_")) {
      error = new AppError(`Upload error: ${err.message}`, 400);
    }

    sendErrorProd(error, res);
  }
  next();
};
