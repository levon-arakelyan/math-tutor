import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ICONS } from '../config/icons.js';
import { FORM, SITE_NAME } from '../config/site.js';
import { TEXTS } from '../content/texts.js';

const STATUS = { READY: 'ready', SENDING: 'sending', SENT: 'sent', FAILED: 'failed' };

async function send(fields) {
  if (!FORM.ACCESS_KEY) throw new Error('FORM.ACCESS_KEY of src/config/site.js is empty');
  const response = await fetch(FORM.URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: FORM.ACCESS_KEY,
      subject: TEXTS.contact.form.subject,
      from_name: SITE_NAME,
      ...fields,
    }),
    signal: AbortSignal.timeout(FORM.TIMEOUT),
  });
  const { success } = await response.json();
  if (!response.ok || !success) throw new Error(`The message was not sent: ${response.status}`);
}

const NO_CONTACTS = { phone: '', email: '' };

/** A phone or an email, and an optional message. They come to our inbox through Web3Forms. */
export function ContactForm() {
  const texts = TEXTS.contact.form;
  const [status, setStatus] = useState(STATUS.READY);
  /** One of them is enough, so each is required only while the other is empty. */
  const [contacts, setContacts] = useState(NO_CONTACTS);
  const isSending = status === STATUS.SENDING;

  const submit = async (event) => {
    event.preventDefault();
    if (isSending) return;
    const form = event.currentTarget;
    setStatus(STATUS.SENDING);
    try {
      await send(Object.fromEntries([...new FormData(form)].filter(([, value]) => value.trim())));
      form.reset();
      setContacts(NO_CONTACTS);
      setStatus(STATUS.SENT);
    } catch (error) {
      console.error(error);
      setStatus(STATUS.FAILED);
    }
  };

  /** Filling in one field also removes the error of the other. */
  const change = ({ currentTarget }) => {
    const { phone, email } = currentTarget.form.elements;
    [phone, email].forEach((field) => field.setCustomValidity(''));
    setContacts({ phone: phone.value, email: email.value });
  };
  const showError = ({ currentTarget }, invalid) =>
    currentTarget.setCustomValidity(currentTarget.validity.valueMissing ? texts.missing : invalid);

  return (
    <form className="contact-form" onSubmit={submit}>
      <p className="contact-hint">{texts.hint}</p>
      <label>
        {texts.phone}
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          required={!contacts.email}
          pattern={FORM.PHONE_PATTERN}
          maxLength={FORM.MAX_PHONE}
          onInvalid={(event) => showError(event, texts.invalidPhone)}
          onInput={change}
        />
      </label>
      <label>
        {texts.email}
        <input
          type="email"
          name="email"
          autoComplete="email"
          required={!contacts.phone}
          maxLength={FORM.MAX_EMAIL}
          onInvalid={(event) => showError(event, texts.invalidEmail)}
          onInput={change}
        />
      </label>
      <label>
        {texts.message}
        <textarea name="message" rows={FORM.ROWS} maxLength={FORM.MAX_MESSAGE} placeholder={texts.example} />
      </label>
      {/* People don't see it. If a bot checks it, Web3Forms ignores the message. */}
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
      <button type="submit" className="button is-dark is-large" aria-disabled={isSending}>
        {isSending ? texts.sending : texts.send} <FontAwesomeIcon icon={ICONS.NEXT} />
      </button>
      <p role="status" className={status === STATUS.FAILED ? 'is-failed' : undefined}>
        {status === STATUS.SENT && texts.sent}
        {status === STATUS.FAILED && texts.failed}
      </p>
    </form>
  );
}
