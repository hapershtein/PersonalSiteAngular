import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { ContactForm, EmailResponse } from '../models/contact.model';

@Injectable({
  providedIn: 'root'
})
export class EmailService {
  constructor() {}

  /**
   * Sends an email with the contact form data.
   *
   * TODO: Integrate with a real email service:
   * - SendGrid: https://sendgrid.com/
   * - AWS SES: https://aws.amazon.com/ses/
   * - Firebase Functions: https://firebase.google.com/docs/functions
   * - EmailJS: https://www.emailjs.com/
   *
   * Example implementation with SendGrid:
   * ```typescript
   * return this.http.post<EmailResponse>('/api/send-email', data);
   * ```
   */
  sendEmail(data: ContactForm): Observable<EmailResponse> {
    // Log the form data for now
    console.log('Contact form submission:', data);

    // Simulate API call with delay
    return of({
      success: true,
      message: 'Email service is prepared for integration. Form data logged to console.'
    }).pipe(delay(1000));
  }
}
