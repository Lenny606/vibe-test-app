import nodemailer from 'nodemailer';
import { User } from '../models/User';
import { Reservation, ReservationType } from '../models/Reservation';
import { logger } from '../utils/logger';

// Create transporter (configure with your email service)
const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

export const sendReservationEmail = async (
  user: User,
  reservation: Reservation,
  type: ReservationType
) => {
  try {
    const subject = `Reservation Confirmation - ${type === ReservationType.SKI_RENTAL ? 'Ski Rental' : 'Ski School'}`;
    
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2c3e50;">Reservation Confirmation</h2>
        <p>Dear ${user.firstName} ${user.lastName},</p>
        <p>Thank you for your reservation! Here are the details:</p>
        
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #34495e; margin-top: 0;">Reservation Details</h3>
          <p><strong>Reservation ID:</strong> ${reservation.id}</p>
          <p><strong>Type:</strong> ${type === ReservationType.SKI_RENTAL ? 'Ski Rental' : 'Ski School'}</p>
          <p><strong>Date:</strong> ${reservation.reservationDate.toLocaleDateString()}</p>
          <p><strong>Time:</strong> ${reservation.startTime} - ${reservation.endTime}</p>
          <p><strong>Total Price:</strong> $${reservation.totalPrice}</p>
          <p><strong>Status:</strong> ${reservation.status}</p>
        </div>
        
        <p>We will review your reservation and confirm it shortly. You will receive another email once it's confirmed.</p>
        
        <p>If you have any questions, please don't hesitate to contact us.</p>
        
        <p>Best regards,<br>Ski Reservation Team</p>
      </div>
    `;

    const mailOptions = {
      from: process.env.SMTP_FROM || 'noreply@skireservation.com',
      to: user.email,
      subject,
      html: htmlContent
    };

    await transporter.sendMail(mailOptions);
    logger.info('Reservation email sent successfully', { userId: user.id, reservationId: reservation.id });

    // Send admin notification
    await sendAdminNotification(user, reservation, type);

  } catch (error) {
    logger.error('Failed to send reservation email:', error);
  }
};

export const sendAdminNotification = async (
  user: User,
  reservation: Reservation,
  type: ReservationType
) => {
  try {
    const subject = `New Reservation - ${type === ReservationType.SKI_RENTAL ? 'Ski Rental' : 'Ski School'}`;
    
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #e74c3c;">New Reservation Received</h2>
        
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #34495e; margin-top: 0;">Customer Information</h3>
          <p><strong>Name:</strong> ${user.firstName} ${user.lastName}</p>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Phone:</strong> ${user.phone}</p>
        </div>
        
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #34495e; margin-top: 0;">Reservation Details</h3>
          <p><strong>Reservation ID:</strong> ${reservation.id}</p>
          <p><strong>Type:</strong> ${type === ReservationType.SKI_RENTAL ? 'Ski Rental' : 'Ski School'}</p>
          <p><strong>Date:</strong> ${reservation.reservationDate.toLocaleDateString()}</p>
          <p><strong>Time:</strong> ${reservation.startTime} - ${reservation.endTime}</p>
          <p><strong>Total Price:</strong> $${reservation.totalPrice}</p>
          <p><strong>Status:</strong> ${reservation.status}</p>
        </div>
        
        <p>Please review and confirm this reservation.</p>
      </div>
    `;

    const mailOptions = {
      from: process.env.SMTP_FROM || 'noreply@skireservation.com',
      to: process.env.ADMIN_EMAIL || 'admin@skireservation.com',
      subject,
      html: htmlContent
    };

    await transporter.sendMail(mailOptions);
    logger.info('Admin notification sent successfully', { reservationId: reservation.id });

  } catch (error) {
    logger.error('Failed to send admin notification:', error);
  }
}; 