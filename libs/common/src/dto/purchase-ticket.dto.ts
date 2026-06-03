import { IsUUID, IsInt, Min, Max, IsNotEmpty } from 'class-validator';

export class PurchaseTicketDto {
  @IsUUID('4', { message: 'L\'identifiant de l\'événement doit être un UUID valide' })
  @IsNotEmpty({ message: 'L\'identifiant de l\'événement est requis.' })
  eventId: string;

  @IsInt({ message: 'La quantité doit être un entier' })
  @Min(1, { message: 'La quantité doit être au moins 1' })
  @Max(10, { message: 'La quantité doit être au maximum 10' })
  quantity: number;
}