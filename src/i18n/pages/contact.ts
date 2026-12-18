// Copy for the contact page (src/views/ContactPage.astro)
import type { Lang } from '../config';

const en = {
  title: 'Contact - Moi',
  heading: 'Get in Touch',
  intro:
    "Whether you want to discuss a research collaboration, ask a question about coding, or schedule a climbing session, I'd love to hear from you.",
  formNote: 'Please use the contact form on this page to send your message.',
  /** Email subject line Formspree uses, so it is clear which language the form was in */
  subject: 'New message from c-est-moi.com',
  honeypot: "Don’t fill this out if you're human:",
  name: 'Name',
  email: 'Email',
  message: 'Message',
  send: 'Send Message',
  sending: 'Sending…',
  success: "Thanks, your message has been sent. I'll get back to you soon.",
  error: 'Sorry, something went wrong. Please try again later.',
};

export const contact: Record<Lang, typeof en> = {
  en,
  es: {
    title: 'Contacto - Moi',
    heading: 'Contacta conmigo',
    intro:
      'Si quieres hablar de una colaboración de investigación, preguntarme algo sobre programación u organizar una sesión de escalada, me encantará saber de ti.',
    formNote: 'Usa el formulario de esta página para enviarme tu mensaje.',
    subject: 'New message from c-est-moi.com (ES)',
    honeypot: 'No rellenes este campo si eres una persona:',
    name: 'Nombre',
    email: 'Correo electrónico',
    message: 'Mensaje',
    send: 'Enviar mensaje',
    sending: 'Enviando…',
    success: 'Gracias, tu mensaje se ha enviado. Te responderé pronto.',
    error: 'Lo siento, algo ha fallado. Inténtalo de nuevo más tarde.',
  },
};
