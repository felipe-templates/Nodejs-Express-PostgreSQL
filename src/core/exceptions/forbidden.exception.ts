import Exception from './exception';

class ForbiddenException extends Exception {
  constructor(message: string) {
    super(message);
    this.statusCode = 403;
  }
}

export default ForbiddenException;
