import Exception from './exception';

export class UpdateEntityException extends Exception {
  constructor(message: string) {
    super(message);
    this.statusCode = 400;
  }
}
