import { useState } from 'react';
import SectionHead from '../components/common/SectionHead.jsx';
import Reveal from '../components/common/Reveal.jsx';
import { profile } from '../data/content.js';
import { api } from '../services/api.js';
import { GithubIcon, LinkedinIcon, MailIcon } from '../components/common/ProjectArrows.jsx';

const INITIAL = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const update = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setFieldErrors((fe) => ({ ...fe, [e.target.name]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setServerError('');
    setFieldErrors({});

    try {
      await api.contact(form);
      setStatus('sent');
      setForm(INITIAL);
    } catch (err) {
      setStatus('error');
      let msg = err.message || 'Something went wrong. Please email me directly.';
      try {
        const parsed = JSON.parse(err.message);
        if (parsed?.details) {
          setFieldErrors(parsed.details);
          msg = 'Please fix the highlighted fields.';
        }
      } catch {
        /* message is plain text */
      }
      setServerError(msg);
    }
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHead index="10" eyebrow="Contact">
          Have a problem worth solving? Let's build something intelligent.
        </SectionHead>

        <div className="contact">
          <Reveal className="contact__channels">
            <a href={`mailto:${profile.email}`} className="channel card card--hover">
              <MailIcon />
              <div>
                <p className="mono faint">Email</p>
                <p className="channel__value">{profile.email}</p>
              </div>
            </a>
            <a href={`tel:${profile.phone.replace(/-/g, '')}`} className="channel card card--hover">
              <span className="mono channel__glyph" aria-hidden="true">☎</span>
              <div>
                <p className="mono faint">Phone</p>
                <p className="channel__value">{profile.phone}</p>
              </div>
            </a>
            <div className="channel card">
              <span className="mono channel__glyph" aria-hidden="true">⌖</span>
              <div>
                <p className="mono faint">Location</p>
                <p className="channel__value">{profile.location}</p>
              </div>
            </div>
            <div className="contact__social">
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
                <GithubIcon size={15} /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
                <LinkedinIcon size={15} /> LinkedIn
              </a>
            </div>
          </Reveal>

          <Reveal delay={1} className="contact__form-wrap">
            {status === 'sent' ? (
              <div className="card contact__sent" role="status">
                <p className="mono accent">✓ message received</p>
                <h3 className="h3">Thanks — I'll get back to you soon.</h3>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => setStatus('idle')}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form className="card contact__form" onSubmit={onSubmit} noValidate>
                <div className="contact__row">
                  <div className="field">
                    <label htmlFor="cf-name">Name</label>
                    <input
                      id="cf-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={update}
                      required
                    />
                    {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="cf-email">Email</label>
                    <input
                      id="cf-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@domain.com"
                      value={form.email}
                      onChange={update}
                      required
                    />
                    {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="cf-subject">Subject</label>
                  <input
                    id="cf-subject"
                    name="subject"
                    type="text"
                    placeholder="What's this about?"
                    value={form.subject}
                    onChange={update}
                  />
                </div>

                <div className="field">
                  <label htmlFor="cf-message">Message</label>
                  <textarea
                    id="cf-message"
                    name="message"
                    rows={6}
                    placeholder="Tell me about the problem you're solving…"
                    value={form.message}
                    onChange={update}
                    required
                  />
                  {fieldErrors.message && (
                    <span className="field-error">{fieldErrors.message}</span>
                  )}
                </div>

                {serverError && (
                  <p className="field-error" role="alert">{serverError}</p>
                )}

                <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
