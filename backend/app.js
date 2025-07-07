import express from 'express';  
import morgan from 'morgan';  
import helmet from 'helmet';  
import xss from 'xss-clean';  
import mongoSanitize from 'express-mongo-sanitize';  
import compression from 'compression';  
import cors from 'cors';  
import { errorHandler } from './middleware/error-handler.js';  
import router from './routes/index.js';  
import { AppError } from './utils/app-error.js';



const app = express();


app.use(cors({
  origin: '*', // Adjust this to your needs, e.g., specify allowed origins
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true,
}));
app.use(helmet());
app.use(xss());
app.use(mongoSanitize());
app.use(compression());

// 2. Body parsers
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// 3. Static files (only if needed)
app.use(express.static('public'));

// 4. Logging (single instance)
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// 5. Routes
app.use("/api/v1", router);

// 6. 404 Handler
app.use((req, res, next) => {
  next(new AppError(`Not Found - ${req.originalUrl}`, 404));
});

// 7. Error handler (LAST)
app.use(errorHandler);
  
export default app;