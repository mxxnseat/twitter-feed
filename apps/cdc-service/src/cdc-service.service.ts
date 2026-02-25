import { Injectable } from '@nestjs/common';

@Injectable()
export class CdcServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
