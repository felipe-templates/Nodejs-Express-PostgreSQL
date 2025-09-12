export interface IRequestResponse<T = any> {
  status: number;
  data: T;
}
