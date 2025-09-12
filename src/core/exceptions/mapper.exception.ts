import Exception from './exception';

export class MapperException extends Exception {
  constructor(message: string) {
    super(message);
    this.statusCode = 400;
  }
}
