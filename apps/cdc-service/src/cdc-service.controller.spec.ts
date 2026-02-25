import { Test, TestingModule } from '@nestjs/testing';
import { CdcServiceController } from './cdc-service.controller';
import { CdcServiceService } from './cdc-service.service';

describe('CdcServiceController', () => {
  let cdcServiceController: CdcServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [CdcServiceController],
      providers: [CdcServiceService],
    }).compile();

    cdcServiceController = app.get<CdcServiceController>(CdcServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(cdcServiceController.getHello()).toBe('Hello World!');
    });
  });
});
