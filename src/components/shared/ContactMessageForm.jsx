import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { contactServiceOptions } from '../../data/extraData';
import { siteConfig } from '../../config/siteConfig';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d()\s-]{7,20}$/;

export function ContactMessageForm({
  defaultService = 'IT Recycling',
  submitLabel = 'Send Message',
  mode = 'contact',
  idPrefix = 'contact',
}) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: defaultService,
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [bookingRef, setBookingRef] = useState('');

  const validate = () => {
    const next = {};
    if (!form.firstName.trim()) next.firstName = 'First name is required.';
    if (!form.lastName.trim()) next.lastName = 'Last name is required.';
    if (!form.email.trim()) next.email = 'Email address is required.';
    else if (!EMAIL_RE.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!form.phone.trim()) next.phone = 'Telephone number is required.';
    else if (!PHONE_RE.test(form.phone.trim())) next.phone = 'Enter a valid telephone number.';
    if (!form.service) next.service = 'Please select a service.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please include a short message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    const prefix = mode === 'repair' ? 'RPR' : 'ENQ';
    const ref = `${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(ref);
  };

  const reset = () => {
    setBookingRef('');
    setErrors({});
    setForm({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      service: defaultService,
      message: '',
    });
  };

  if (bookingRef) {
    return (
      <div className="enquiry-success" role="status" aria-live="polite">
        <div className="enquiry-success__icon">
          <CheckCircle2 size={46} />
        </div>
        <h3>
          {mode === 'repair' ? 'Repair Request Logged!' : 'Message Received!'}
        </h3>
        <p>
          Thank you, <strong>{form.firstName} {form.lastName}</strong>. Your{' '}
          <strong>{form.service}</strong> request has been recorded with demo reference{' '}
          <strong>{bookingRef}</strong>.
        </p>
        {mode === 'repair' ? (
          <p>
            In production, a printable booking summary and courier address label are emailed to{' '}
            <strong>{form.email}</strong>. Need urgent help? Call{' '}
            <strong>{siteConfig.contact.phone}</strong>.
          </p>
        ) : (
          <p>
            Our team will reply to <strong>{form.email}</strong> within one working day.
          </p>
        )}
        <p className="enquiry-success__note">
          Frontend demo confirmation — no external data was transmitted.
        </p>
        <button type="button" className="enquiry-submit-btn" onClick={reset}>
          {mode === 'repair' ? 'BOOK ANOTHER REPAIR' : 'SEND ANOTHER MESSAGE'}
        </button>
      </div>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="enquiry-row">
        <div className="enquiry-field">
          <label htmlFor={`${idPrefix}-first`} className="sr-only">
            First Name
          </label>
          <input
            id={`${idPrefix}-first`}
            type="text"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleChange('firstName')}
            className={`enquiry-input ${errors.firstName ? 'is-invalid' : ''}`}
          />
          {errors.firstName && <span className="enquiry-error">{errors.firstName}</span>}
        </div>
        <div className="enquiry-field">
          <label htmlFor={`${idPrefix}-last`} className="sr-only">
            Last Name
          </label>
          <input
            id={`${idPrefix}-last`}
            type="text"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange('lastName')}
            className={`enquiry-input ${errors.lastName ? 'is-invalid' : ''}`}
          />
          {errors.lastName && <span className="enquiry-error">{errors.lastName}</span>}
        </div>
      </div>

      <div className="enquiry-row">
        <div className="enquiry-field">
          <label htmlFor={`${idPrefix}-email`} className="sr-only">
            Email Address
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange('email')}
            className={`enquiry-input ${errors.email ? 'is-invalid' : ''}`}
          />
          {errors.email && <span className="enquiry-error">{errors.email}</span>}
        </div>
        <div className="enquiry-field">
          <label htmlFor={`${idPrefix}-phone`} className="sr-only">
            Telephone Number
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            placeholder="Telephone Number"
            value={form.phone}
            onChange={handleChange('phone')}
            className={`enquiry-input ${errors.phone ? 'is-invalid' : ''}`}
          />
          {errors.phone && <span className="enquiry-error">{errors.phone}</span>}
        </div>
      </div>

      <div className="enquiry-field">
        <label htmlFor={`${idPrefix}-service`} className="sr-only">
          Service Required
        </label>
        <select
          id={`${idPrefix}-service`}
          value={form.service}
          onChange={handleChange('service')}
          className={`enquiry-input enquiry-select ${errors.service ? 'is-invalid' : ''}`}
        >
          {contactServiceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.service && <span className="enquiry-error">{errors.service}</span>}
      </div>

      <div className="enquiry-field">
        <label htmlFor={`${idPrefix}-message`} className="sr-only">
          Message
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={5}
          placeholder={
            mode === 'repair'
              ? 'Describe the device model, fault, and quantity needing repair...'
              : 'Message'
          }
          value={form.message}
          onChange={handleChange('message')}
          className={`enquiry-input enquiry-textarea ${errors.message ? 'is-invalid' : ''}`}
        />
        {errors.message && <span className="enquiry-error">{errors.message}</span>}
      </div>

      <button type="submit" className="enquiry-submit-btn">
        {submitLabel}
      </button>
    </form>
  );
}
