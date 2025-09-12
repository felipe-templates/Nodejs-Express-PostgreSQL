import Exception from './exception';

class DeleteEntityException extends Exception {
  constructor(message: string) {
    super(message);
    this.statusCode = 400;
  }
}

export default DeleteEntityException;
