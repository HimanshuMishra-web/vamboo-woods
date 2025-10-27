import nodemailer from 'nodemailer';
import { IEnquiry } from '@/models/Enquiry';

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendEnquiryNotification(enquiry: IEnquiry) {
  const adminEmail = process.env.ADMIN_EMAIL;
  
  if (!adminEmail) {
    throw new Error('Admin email not configured');
  }

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: adminEmail,
    subject: `New Purchase Enquiry from ${enquiry.customerName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: #8B4513; color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">Vamboo Woods</h1>
          <p style="margin: 5px 0 0 0; opacity: 0.9;">New Purchase Enquiry</p>
        </div>
        
        <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <h2 style="color: #8B4513; margin-top: 0;">Customer Details</h2>
          <p><strong>Name:</strong> ${enquiry.customerName}</p>
          <p><strong>Email:</strong> ${enquiry.customerEmail}</p>
          ${enquiry.customerPhone ? `<p><strong>Phone:</strong> ${enquiry.customerPhone}</p>` : ''}
          ${enquiry.message ? `<p><strong>Message:</strong> ${enquiry.message}</p>` : ''}
          
          <h3 style="color: #8B4513; margin-top: 30px;">Order Details</h3>
          <div style="border: 1px solid #e0e0e0; border-radius: 8px; padding: 20px; margin: 20px 0;">
            ${enquiry.items.map(item => `
              <div style="display: flex; align-items: center; padding: 10px 0; border-bottom: 1px solid #f0f0f0;">
                <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 4px; margin-right: 15px;">
                <div style="flex: 1;">
                  <h4 style="margin: 0 0 5px 0; color: #333;">${item.name}</h4>
                  <p style="margin: 0; color: #666;">Quantity: ${item.quantity}</p>
                  <p style="margin: 0; color: #8B4513; font-weight: bold;">₹${item.price}</p>
                </div>
              </div>
            `).join('')}
          </div>
          
          <div style="background-color: #f8f8f8; padding: 15px; border-radius: 8px; margin-top: 20px;">
            <h3 style="margin: 0 0 10px 0; color: #8B4513;">Total Amount: ₹${enquiry.totalAmount}</h3>
          </div>
          
          <div style="margin-top: 30px; text-align: center;">
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/admin/enquiries" 
               style="background-color: #8B4513; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              View in Admin Panel
            </a>
          </div>
        </div>
        
        <div style="text-align: center; margin-top: 20px; color: #666; font-size: 12px;">
          <p>This email was sent from your Vamboo Woods eCommerce website.</p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Enquiry notification email sent successfully');
  } catch (error) {
    console.error('Error sending enquiry notification email:', error);
    throw error;
  }
}

export async function sendEnquiryConfirmation(enquiry: IEnquiry) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: enquiry.customerEmail,
    subject: 'Thank you for your enquiry - Vamboo Woods',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: #8B4513; color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">Vamboo Woods</h1>
          <p style="margin: 5px 0 0 0; opacity: 0.9;">Handcrafted Excellence</p>
        </div>

        <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <h2 style="color: #8B4513; margin-top: 0;">Thank you for your enquiry!</h2>
          <p>Dear ${enquiry.customerName},</p>
          <p>Thank you for your interest in our handcrafted products. We have received your enquiry and will get back to you within 24 hours with pricing and availability details.</p>

          <div style="background-color: #f8f8f8; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin: 0 0 10px 0; color: #8B4513;">Enquiry Summary</h3>
            <p><strong>Total Items:</strong> ${enquiry.items.length}</p>
            <p><strong>Total Amount:</strong> ₹${enquiry.totalAmount}</p>
          </div>

          <p>We appreciate your support for traditional Indian handicrafts and look forward to serving you!</p>

          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0;">
            <p style="margin: 0; font-size: 14px; color: #666;">
              Best regards,<br>
              The Vamboo Woods Team
            </p>
          </div>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Enquiry confirmation email sent successfully');
  } catch (error) {
    console.error('Error sending enquiry confirmation email:', error);
    throw error;
  }
}

export async function sendPasswordResetEmail(email: string, resetToken: string) {
  const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${resetToken}`;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Password Reset - Vamboo Woods',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: #8B4513; color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">Vamboo Woods</h1>
          <p style="margin: 5px 0 0 0; opacity: 0.9;">Password Reset</p>
        </div>

        <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <h2 style="color: #8B4513; margin-top: 0;">Reset Your Password</h2>
          <p>You have requested to reset your password. Click the button below to create a new password:</p>

          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetUrl}"
               style="background-color: #8B4513; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
              Reset Password
            </a>
          </div>

          <p style="color: #666; font-size: 14px;">
            This link will expire in 1 hour for security reasons. If you didn't request this password reset, please ignore this email.
          </p>

          <p style="color: #666; font-size: 14px;">
            If the button doesn't work, copy and paste this URL into your browser:<br>
            <a href="${resetUrl}" style="color: #8B4513; word-break: break-all;">${resetUrl}</a>
          </p>

          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0;">
            <p style="margin: 0; font-size: 14px; color: #666;">
              Best regards,<br>
              The Vamboo Woods Team
            </p>
          </div>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Password reset email sent successfully');
  } catch (error) {
    console.error('Error sending password reset email:', error);
    throw error;
  }
}
