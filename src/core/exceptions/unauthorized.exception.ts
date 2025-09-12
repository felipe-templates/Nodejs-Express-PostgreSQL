import Exception from './exception';

class UnauthorizedException extends Exception {
  constructor(message: string) {
    super(message);
    this.statusCode = 401;
  }
}

export default UnauthorizedException;
