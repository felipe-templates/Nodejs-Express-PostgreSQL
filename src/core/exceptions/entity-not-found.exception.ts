import Exception from './exception';

class EntityNotFoundException extends Exception {
  constructor(message: string) {
    super(message);
    this.statusCode = 400;
  }
}

export default EntityNotFoundException;
