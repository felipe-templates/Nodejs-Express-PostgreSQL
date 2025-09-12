class Exception extends Error {
  statusCode: number = 500;

  constructor(message: string) {
    super(message);
    this.name = new.target.name;
    Error.captureStackTrace(this, new.target);
  }
}

export default Exception;
