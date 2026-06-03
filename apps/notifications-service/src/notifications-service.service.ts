import { Injectable, Logger } from '@nestjs/common';
import { EmailService } from './email.service';

@Injectable()
export class NotificationsServiceService {
  private readonly logger = new Logger(NotificationsServiceService.name);

  constructor(private readonly emailService: EmailService) {}

  async sendWelcomeEmail(data: {
    userId: string;
    email: string;
    name: string;
  }) {
    this.logger.log(`Envoi d'un courriel de bienvenue à ${data.email}`);

    const html = `
      <h1>Bienvenue sur Event, ${data.name}! 🎉</h1>
      <p>Votre compte a été créé avec succès.</p>
      <p>Vous pouvez maintenant :</p>

<ul>
<li>Parcourir et découvrir des événements</li>
<li>Acheter des billets</li>
<li>Créer vos propres événements</li>
</ul>
<p>Bonnes fêtes !</p>
    `;

    await this.emailService.sendEmail(
      data.email,
      'Bienvenue sur Event!',
      html,
    );
  }

  async sendTicketPurchasedEmail(data: {
    userId: string;
    email?: string;
    ticketCode: string;
    eventTitle?: string;
    quantity: number;
    totalPrice: number;
  }) {
    const email = data.email || 'user@example.com'; // Fallback for demo
    this.logger.log(`Envoie de ticket de confirmation a ${email}`);

    const html = `
      <h1>Ticket Confirmer! 🎟️</h1>
      <p>Votre achat de billet a été effectué avec succès..</p>
      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Evennement:</strong> ${data.eventTitle || 'Votre evennement'}</p>
        <p><strong>Ticket Code:</strong> ${data.ticketCode}</p>
        <p><strong>Quantité:</strong> ${data.quantity}</p>
        <p><strong>Total:</strong> $${(data.totalPrice / 100).toFixed(2)}</p>
      </div>
      <p>Présentez ce code de billet à l'entrée de l'événement..</p>
    `;

    await this.emailService.sendEmail(email, 'Votre billet est confirmé.!', html);
  }

  async sendTicketCancelledEmail(data: {
    ticketId: string;
    userId: string;
    email?: string;
  }) {
    const email = data.email || 'user@example.com';
    this.logger.log(`Envoi d'un avis d'annulation à ${email}`);

    const html = `
     <h1>Billet annulé</h1>

<p>Votre billet a été annulé comme demandé.</p>

<p>Si vous n'avez pas demandé cette annulation, veuillez contacter l'assistance.</p>
    `;

    await this.emailService.sendEmail(email, 'Ticket Cancelled', html);
  }

  sendEventCancelledEmail(data: {
    eventId: string;
    eventTitle?: string;
    organizerId: string;
  }) {
    this.logger.log(`Envoi d'un avis d'annulation à ${data.organizerId}`);
  }
}
