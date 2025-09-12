import { Expose } from 'class-transformer';

export class Example {
  @Expose()
  greeting!: string;

  @Expose()
  greetingResponse!: string;
}
