import { IsNotEmpty } from 'class-validator';

export class ExampleInDTO {
  @IsNotEmpty({ message: 'Greeting is required' })
  greeting!: string;
}
