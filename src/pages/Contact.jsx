import { useState } from 'react';
import { useT } from '../i18n/useT.js';
import { contact } from '../data/site.js';

export default function Contact() {
  const { t } = useT();
  const c = t.contact;
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  // Pas de backend : le formulaire ouvre simplement un e-mail pré-rempli.
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Rong Xing – ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${c.phoneField}: ${form.phone}`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <section className="container section">
      <h1>{c.title}</h1>
      <p className="lead">{c.intro}</p>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="info-block reveal">
            <h3>{c.address}</h3>
            <p>{c.addressText}</p>
            <a href={contact.mapSearch} target="_blank" rel="noreferrer" className="link-arrow">{c.mapTitle} →</a>
          </div>
          <div className="info-block reveal">
            <h3>{c.phone}</h3>
            <p><a href={`tel:${contact.phoneTel}`}>{contact.phone}</a></p>
          </div>
          <div className="info-block reveal">
            <h3>{c.email}</h3>
            <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
          </div>
          <div className="info-block reveal">
            <h3>{c.hours}</h3>
            <p>{c.hoursText}</p>
          </div>
          <div className="info-block reveal">
            <h3>{c.web}</h3>
            <p><a href={contact.website} target="_blank" rel="noreferrer">rongxing.mg</a></p>
          </div>
        </div>

        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <h2>{c.formTitle}</h2>
          {sent && <p className="success">{c.sent}</p>}
          <label>
            {c.name}
            <input name="name" value={form.name} onChange={onChange} required />
          </label>
          <label>
            {c.phoneField}
            <input name="phone" type="tel" value={form.phone} onChange={onChange} />
          </label>
          <label>
            {c.message}
            <textarea name="message" rows="5" value={form.message} onChange={onChange} required />
          </label>
          <button type="submit" className="btn btn-primary"><span>{c.send}</span></button>
        </form>
      </div>
    </section>
  );
}
