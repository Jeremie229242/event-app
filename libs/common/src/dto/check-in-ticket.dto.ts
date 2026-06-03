import { IsNotEmpty, IsString } from 'class-validator';

export class CheckInTicketDto {
  @IsString({ message: 'Le code du billet doit être une chaîne de caractères.' })
  @IsNotEmpty({ message: 'Ticket code est obligatoire' })
  ticketCode: string;
}