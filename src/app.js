import express from 'express';

import healthRoutes from './modules/health/health.routes.js';

import  {notFound}  from './middleware/notFound.js'
import {errorHandler}  from './middleware/errorHandler.js';

const app = express();

app.use(express.json({limit: '1mb'}));

app.use("/api/v1/health", healthRoutes);

app.use(notFound);

app.use(errorHandler);

export default app;