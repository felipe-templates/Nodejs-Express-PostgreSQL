import { Body, Controller, Middlewares, Post, Response, Route, SuccessResponse, Tags } from 'tsoa';
import type { IRequestResponse } from '../interfaces/request-response.interface';
import { ExampleInDTO } from '../DTOs/in/example.in.dto';
import { ExampleOutDTO } from '../DTOs/out/example.out.dto';
import { inject, singleton } from 'tsyringe';
import { toInstance } from '../../utils/mapper';
import { Example } from '../../business-logic/entities/example.entity';
import { ExampleService } from '../../business-logic/services/example.service';
import { validateDTO } from '../middlewares/validate-dto.middleware';

@singleton()
@Route('example')
@Tags('Example')
export class ExampleController extends Controller {
  constructor(@inject(ExampleService) private exampleService: ExampleService) {
    super();
  }

  @Post()
  @SuccessResponse('200')
  @Response<IRequestResponse>('400', 'Bad request')
  @Response<IRequestResponse>('500', 'Internal server error')
  @Middlewares(validateDTO(ExampleInDTO))
  public async signIn(@Body() example: ExampleInDTO): Promise<ExampleOutDTO> {
    this.setStatus(200);
    const result = await this.exampleService.create(toInstance<Example>(Example, example));
    return toInstance<ExampleOutDTO>(ExampleOutDTO, result);
  }
}
