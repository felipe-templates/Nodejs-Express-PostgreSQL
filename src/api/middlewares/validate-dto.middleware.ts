import { plainToInstance } from 'class-transformer';
import { validate, ValidationError } from 'class-validator';
import type { Request, Response, NextFunction } from 'express';

/**
 * Middleware to validate DTOs (Data Transfer Objects) in Express.
 * @param type - The class type to validate against.
 * @returns An Express middleware function.
 */
export function validateDTO<T extends object>(
  type: new () => T
): (req: Request, res: Response, next: NextFunction) => Promise<void> {
  return async (req: Request, res: Response, next: NextFunction) => {
    const body = req.body ?? {};
    const data = plainToInstance(type, body, { enableImplicitConversion: true }) ?? {};
    const errors = await validate(data, { stopAtFirstError: false });

    if (errors.length > 0) {
      const errorMessages = collectAllErrors(errors);
      res.status(400).json({ errors: errorMessages });
      return;
    }
    next();
  };
}

function collectAllErrors(
  errors: ValidationError[],
  parentPath: string = ''
): Array<{ path: string; messages: string[] }> {
  const result: Array<{ path: string; messages: string[] }> = [];

  for (const error of errors) {
    if (!error?.property) {
      continue;
    }
    const currentPath = parentPath ? `${parentPath}.${error.property}` : error.property;
    const formattedPath = formatPath(currentPath);

    if (error.constraints) {
      result.push({
        path: formattedPath,
        messages: Object.values(error.constraints),
      });
    }

    if (error.children && error.children.length > 0) {
      const nestedErrors = collectAllErrors(error.children, formattedPath);
      result.push(...nestedErrors);
    }
  }

  return result;
}

function formatPath(path: string): string {
  return path
    .split('.')
    .map((segment) => (/^\d+$/.test(segment) ? `[${segment}]` : segment))
    .join('.')
    .replace(/\.\[/g, '[');
}
