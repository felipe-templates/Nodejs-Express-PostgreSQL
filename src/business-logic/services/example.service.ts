import { singleton } from 'tsyringe';
import { Example } from '../entities/example.entity';

@singleton()
export class ExampleService {
  async create(example: Example): Promise<Example> {
    example.greetingResponse = 'Hello';
    return example;
  }
}
