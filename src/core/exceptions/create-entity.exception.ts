import Exception from './exception';

class CreateEntityException extends Exception {
  constructor(message: string) {
    super(message);
    this.statusCode = 400;
  }
}

export default CreateEntityException;
