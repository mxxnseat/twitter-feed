import { Controller, Get } from '@nestjs/common';
import { CdcServiceService } from './cdc-service.service';

@Controller()
export class CdcServiceController {
  constructor(private readonly cdcServiceService: CdcServiceService) {}

  @Get()
  getHello(): string {
    return this.cdcServiceService.getHello();
  }
}
