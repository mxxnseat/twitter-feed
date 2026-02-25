import { Module } from '@nestjs/common';
import { CdcServiceController } from './cdc-service.controller';
import { CdcServiceService } from './cdc-service.service';

@Module({
  imports: [],
  controllers: [CdcServiceController],
  providers: [CdcServiceService],
})
export class CdcServiceModule {}
