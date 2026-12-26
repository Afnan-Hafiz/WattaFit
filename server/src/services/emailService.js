const config = require('../config/env');

/**
 * Email Service Abstraction
 * Configure an SMTP or transactional email provider (Resend, SendGrid, Nodemailer)
 * for production password reset emails.
 */
class EmailService {
  async sendPasswordResetEmail(toEmail, resetToken) {
    const resetUrl = `${config.clientUrl}/reset-password?token=${resetToken}`;

    if (config.nodeEnv === 'development') {
      console.log(`[EmailService] Password reset link for ${toEmail}: ${resetUrl}`);
    }

    return {
      sent: true,
      mode: 'development-log',
      resetUrl: config.nodeEnv === 'development' ? resetUrl : undefined,
    };
  }
}

module.exports = new EmailService();
