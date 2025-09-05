// src/pages/Register.jsx
import React, { useState } from 'react';

/**
 * Register page with client validation and inline messages.
 * On success: console.log and show a non-blocking success message.
 */
export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [touched, setTouched] = useState({});
  const [success, setSuccess] = useState(null);

  const validate = (values) => {
    const errs = {};
    if (!values.name.trim()) errs.name = 'Name is required';
    if (!values.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errs.email = 'Enter a valid email';
    if (!values.password) errs.password = 'Password is required';
    else if (values.password.length < 6) errs.password = 'Password must be at least 6 characters';
    return errs;
  };

  const errors = validate(form);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, password: true });
    const errs = validate(form);
    if (Object.keys(errs).length === 0) {
      // Simulate successful registration
      const payload = { name: form.name.trim(), email: form.email.trim(), password: form.password };
      console.log('Register submitted:', payload);
      setSuccess('Registration simulated — check console for submitted object.');
      // clear password only (we leave name/email for convenience)
      setForm((f) => ({ ...f, password: '' }));
      // hide success after 4 seconds
      setTimeout(() => setSuccess(null), 4000);
    }
  };

  return (
    <section aria-labelledby="register-heading">
      <h1 id="register-heading">Register</h1>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            onBlur={handleBlur}
            className={touched.name && errors.name ? 'input-error' : ''}
            aria-invalid={!!(touched.name && errors.name)}
            aria-describedby={touched.name && errors.name ? 'name-error' : undefined}
            required
          />
          {touched.name && errors.name && <div id="name-error" className="field-error">{errors.name}</div>}
        </div>

        <div className="form-row">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={touched.email && errors.email ? 'input-error' : ''}
            aria-invalid={!!(touched.email && errors.email)}
            aria-describedby={touched.email && errors.email ? 'email-error' : undefined}
            required
          />
          {touched.email && errors.email && <div id="email-error" className="field-error">{errors.email}</div>}
        </div>

        <div className="form-row">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            onBlur={handleBlur}
            className={touched.password && errors.password ? 'input-error' : ''}
            aria-invalid={!!(touched.password && errors.password)}
            aria-describedby={touched.password && errors.password ? 'password-error' : undefined}
            required
            minLength={6}
          />
          {touched.password && errors.password && <div id="password-error" className="field-error">{errors.password}</div>}
        </div>

        <div className="flex" style={{ justifyContent: 'flex-end' }}>
          <button type="submit" className="btn">Create account</button>
        </div>

        {success && <div className="success-banner" role="status" aria-live="polite">{success}</div>}
      </form>
    </section>
  );
}