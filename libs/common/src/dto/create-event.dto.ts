import {
    IsString,
    IsNotEmpty,
    IsOptional,
    IsDateString,
    IsInt,
    Min,
    MaxLength,
  } from 'class-validator';
  
  export class CreateEventDto {
    @IsString({ message: 'Le titre doit être une chaîne de caractères.' })
    @IsNotEmpty({ message: 'Le Titre est obligatoire' })
    @MaxLength(255)
    title: string;
  
    @IsString({ message: 'Description doit être une chaîne de caractères' })
    @IsOptional()
    description?: string;
  
    @IsDateString({}, { message: 'La date doit être une chaîne de date valide.' })
    @IsNotEmpty({ message: 'Date est obligatoire' })
    date: string;
  
    @IsString({ message: 'Location doit être une chaîne de caractères' })
    @IsNotEmpty({ message: 'Location est obligatoire' })
    @MaxLength(255)
    location: string;
  
    @IsInt()
    @Min(1, { message: 'La capacité doit être au moins 1' })
    capacity: number;
  
    @IsInt()
    @Min(0, { message: 'Le prix doit être au moins 0' })
    @IsOptional()
    price: number;
  }