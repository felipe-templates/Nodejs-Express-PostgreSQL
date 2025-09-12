import type { Request, Response, NextFunction } from 'express';
import Exception from '../../core/exceptions/exception';

/**
 * Error handling middleware.
 * @param err - The error object.
 * @param req - The request object.
 * @param res - The response object.
 * @param next - The next middleware function.
 * @returns
 */
export function errorHandler(err: any, req: Request, res: Response, next: NextFunction): void {
  if (err instanceof Exception) {
    const statusCode = err?.statusCode ?? 500;
    const message = err?.message ?? 'Internal server error';

    res.status(statusCode).json({ message });
    return;
  }

  if (err instanceof Error) {
    res.status(500).json({
      message: 'Internal Server Error',
    });
    return;
  }

  next();
}
