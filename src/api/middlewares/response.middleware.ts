import type { Request, Response, NextFunction } from 'express';
import { IRequestResponse } from '../interfaces/request-response.interface';

/**
 * Middleware to format the response.
 * @param req - The request object.
 * @param res - The response object.
 * @param next - The next middleware function.
 */
export const responseFormatter = (req: Request, res: Response, next: NextFunction) => {
  const defaultSend = res.send;

  res.send = function (data: any) {
    const responseFormat: IRequestResponse = {
      status: res.statusCode,
      data: typeof data === 'string' ? JSON.parse(data) : data,
    };

    res.setHeader('Content-Type', 'application/json');
    defaultSend.call(this, JSON.stringify(responseFormat));
    return this;
  };

  next();
};
