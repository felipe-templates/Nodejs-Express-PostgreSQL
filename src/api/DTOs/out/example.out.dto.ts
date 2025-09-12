import { Expose } from 'class-transformer';

export class ExampleOutDTO {
  @Expose()
  greeting!: string;

  @Expose()
  greetingResponse!: string;
}
