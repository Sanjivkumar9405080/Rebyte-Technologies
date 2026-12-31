import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { serviceOptions } from '../data/siteData';
import { siteConfig } from '../config/siteConfig';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d()\s-]{7,20}$/;

export function EnquiryForm({
  initialService = 'Refurbished IT Equipment',
  initialMessage = '',
  idPrefix = 'quote',
  onSuccess,
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: initialService || 'Refurbished IT Equipment',
    message: initialMessage || '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      service: initialService || prev.service,
      message: initialMessage || prev.message,
    }));
  }, [initialService, initialMessage]);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_RE.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      next.phone = 'Please enter your telephone number.';
    } else if (!PHONE_RE.test(form.phone.trim())) {
      next.phone = 'Please enter a valid telephone number.';
    }
    if (!form.service) {
      next.service = 'Please select a service.';
    }
    return next;
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
    if (onSuccess) onSuccess(form);
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
    setForm({
      name: '',
      email: '',
      phone: '',
      service: 'Refurbished IT Equipment',
      message: '',
    });
  };

  if (submitted) {
    return (
      <div className="enquiry-success" role="status" aria-live="polite">
        <div className="enquiry-success__icon">
          <CheckCircle2 size={46} />
        </div>
        <h3>Thank You, {form.name.trim()}!</h3>
        <p>
          Your quote request for <strong>{form.service}</strong> has been received. A member of
          the {siteConfig.companyName} team will contact you at{' '}
          <strong>{form.email}</strong> shortly.
        </p>
        <p className="enquiry-success__note">
          Demo prototype confirmation — no external data was transmitted.
        </p>
        <button type="button" className="enquiry-submit-btn" onClick={handleReset}>
          SEND ANOTHER ENQUIRY
        </button>
      </div>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="enquiry-field">
        <label htmlFor={`${idPrefix}-name`} className="sr-only">
          Your Name
        </label>
        <input
          id={`${idPrefix}-name`}
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange('name')}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${idPrefix}-name-err` : undefined}
          className={`enquiry-input ${errors.name ? 'is-invalid' : ''}`}
        />
        {errors.name && (
          <span id={`${idPrefix}-name-err`} className="enquiry-error" role="alert">
            {errors.name}
          </span>
        )}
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
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${idPrefix}-email-err` : undefined}
            className={`enquiry-input ${errors.email ? 'is-invalid' : ''}`}
          />
          {errors.email && (
            <span id={`${idPrefix}-email-err`} className="enquiry-error" role="alert">
              {errors.email}
            </span>
          )}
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
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${idPrefix}-phone-err` : undefined}
            className={`enquiry-input ${errors.phone ? 'is-invalid' : ''}`}
          />
          {errors.phone && (
            <span id={`${idPrefix}-phone-err`} className="enquiry-error" role="alert">
              {errors.phone}
            </span>
          )}
        </div>
      </div>

      <div className="enquiry-field">
        <label htmlFor={`${idPrefix}-service`} className="sr-only">
          Service Required
        </label>
        <div className="enquiry-select-wrap">
          <select
            id={`${idPrefix}-service`}
            value={form.service}
            onChange={handleChange('service')}
            aria-invalid={!!errors.service}
            className={`enquiry-input enquiry-select ${errors.service ? 'is-invalid' : ''}`}
          >
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        {errors.service && (
          <span className="enquiry-error" role="alert">
            {errors.service}
          </span>
        )}
      </div>

      <div className="enquiry-field">
        <label htmlFor={`${idPrefix}-message`} className="sr-only">
          Tell us a bit more (optional)
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={4}
          placeholder="Tell us a bit more (optional)"
          value={form.message}
          onChange={handleChange('message')}
          className="enquiry-input enquiry-textarea"
        />
      </div>

      <button type="submit" className="enquiry-submit-btn">
        REQUEST MY QUOTE
      </button>
    </form>
  );
}
