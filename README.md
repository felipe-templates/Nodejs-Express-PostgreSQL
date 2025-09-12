# Nodejs-Express

## Node v22.19

## Swagger
This project uses [tsoa](https://tsoa-community.github.io/docs/) for API documentation and routing.

## Configurations

### Authentication middleware

1. Add the follow line in tsoa.json, routes:
   `"routes": {
  "authenticationModule": "src/middlewares/authentication.middleware.ts"
}`

2. Create the authentication middleware file at `src/middlewares/authentication.middleware.ts`:

```typescript
import { Request, Response, NextFunction } from 'express';

export function expressAuthentication(request: any, securityName: string, scopes?: any[]): Promise<any> {
  // Implement your authentication logic here
  return new Promise((resolve, reject) => {
    // Example: Check for a valid token in the request headers
    const token = request.headers['authorization'];
    if (token === 'valid-token') {
      resolve({ userId: 1 }); // Return here the payload token
    } else {
      reject(new Error('Unauthorized'));
    }
  });
}
```

3. Add the following decorator to your protected routes:

```typescript
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Security('jwt', [EnumPermissions.CREATE])
```

In this example securityName is `jwt` and the required scope is `CREATE`.
