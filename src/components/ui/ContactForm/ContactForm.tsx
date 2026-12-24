'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/data/site';
import styles from './ContactForm.module.scss';

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    kind: 'success' | 'error';
    text: string;
  } | null>(null);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      next.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (message.trim().length < 10) {
      next.message = 'Please enter a short message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);

    const validationErrors = validate();
    setFieldErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message, website }),
      });

      const payload = (await response.json()) as {
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setStatus({
          kind: 'error',
          text:
            payload.error ??
            `Unable to send right now. Please email ${siteConfig.email} directly.`,
        });
        return;
      }

      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setFieldErrors({});
      setStatus({
        kind: 'success',
        text: 'Message sent. Thanks for reaching out — I will respond soon.',
      });
    } catch {
      setStatus({
        kind: 'error',
        text: `Network error. Please email ${siteConfig.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={(e) => void handleSubmit(e)} noValidate>
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-name" className={styles.label}>
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder="Your name"
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
        />
        {fieldErrors.name ? (
          <p id="contact-name-error" className={styles.errorText} role="alert">
            {fieldErrors.name}
          </p>
        ) : null}
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-email" className={styles.label}>
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@company.com"
          className={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
        />
        {fieldErrors.email ? (
          <p id="contact-email-error" className={styles.errorText} role="alert">
            {fieldErrors.email}
          </p>
        ) : null}
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-subject" className={styles.label}>
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          placeholder="Role inquiry, collaboration, or question"
          className={styles.input}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-invalid={Boolean(fieldErrors.subject)}
          aria-describedby={
            fieldErrors.subject ? 'contact-subject-error' : undefined
          }
        />
        {fieldErrors.subject ? (
          <p id="contact-subject-error" className={styles.errorText} role="alert">
            {fieldErrors.subject}
          </p>
        ) : null}
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message" className={styles.label}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          placeholder="Share details about the role, project, or question."
          className={styles.textarea}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? 'contact-message-error' : undefined
          }
        />
        {fieldErrors.message ? (
          <p id="contact-message-error" className={styles.errorText} role="alert">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      <div>
        <Button type="submit" variant="electric" disabled={submitting}>
          {submitting ? 'Sending…' : 'Send message'}
        </Button>
      </div>

      {status ? (
        <p
          role="status"
          aria-live="polite"
          className={`${styles.status} ${
            status.kind === 'success' ? styles.statusSuccess : styles.statusError
          }`}
        >
          {status.text}
        </p>
      ) : null}

      <p className={styles.note}>
        Validated server-side via <code>/api/contact</code>. If email delivery
        keys are not configured on this deployment, the endpoint honestly reports
        the setup status and directs you to email {siteConfig.email}.
      </p>
    </form>
  );
}
