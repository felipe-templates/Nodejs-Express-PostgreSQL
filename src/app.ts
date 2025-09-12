import 'reflect-metadata';
process.loadEnvFile('./.env');

import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import * as swaggerJson from './api/_generated/swagger/swagger.json';
import * as swaggerUI from 'swagger-ui-express';
import { RegisterRoutes } from './api/_generated/routes';
import { FRONTEND_URL, NODE_ENV, PORT } from './core/config';
import { responseFormatter } from './api/middlewares/response.middleware';
import { errorHandler } from './api/middlewares/error-handler.middleware';

const app = express();
const port = PORT;

function main() {
  app.use(bodyParser.urlencoded({ extended: true }));
  app.use(bodyParser.json());
  app.use(
    cors({
      origin: NODE_ENV === 'production' ? FRONTEND_URL : '*',
      methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  );

  app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'Service is running smoothly' });
  });

  if (NODE_ENV === 'development') {
    app.use(
      '/swagger',
      swaggerUI.serve,
      swaggerUI.setup(swaggerJson, {
        swaggerUrl: NODE_ENV === 'development' ? `http://localhost:${PORT}/v1/swagger.json` : '',
      })
    );

    app.use('/swagger.json', (req, res) => {
      res.setHeader('Content-Type', 'application/json');
      res.send(swaggerJson);
    });
  }

  app.use(responseFormatter);
  RegisterRoutes(app);
  app.use(errorHandler);

  if (NODE_ENV !== 'test') {
    app.listen(port, async () => {
      console.log(`Server is running on port ${port}`);
    });
  }
}

main();
