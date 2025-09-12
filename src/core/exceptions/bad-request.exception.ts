import Exception from './exception';

class BadRequestException extends Exception {
  constructor(message: string) {
    super(message);
    this.statusCode = 400;
  }
}

export default BadRequestException;
