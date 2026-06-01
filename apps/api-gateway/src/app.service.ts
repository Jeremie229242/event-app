import { Injectable } from '@nestjs/common';
import { SERVICES_PORTS } from '@app/common';

@Injectable()
export class AppService {
  getHello(): string {
    return `Api gateway est encours d\'execution sur le port ${SERVICES_PORTS.API_GATEWAY}`;
  }
}
