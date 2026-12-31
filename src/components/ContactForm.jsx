import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ICONS } from '../config/icons.js';
import { PRIVACY_PAGE } from '../config/pages.js';
import { CONTACT_TYPES, FORM, SITE_NAME } from '../config/site.js';
import { useTexts } from '../hooks/usePage.jsx';

const STATUS = { READY: 'ready', SENDING: 'sending', SENT: 'sent', FAILED: 'failed' };

async function send(subject, fields) {
  if (!FORM.ACCESS_KEY) throw new Error('FORM.ACCESS_KEY of src/config/site.js is empty');
  const response = await fetch(FORM.URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: FORM.ACCESS_KEY,
      subject,
      from_name: SITE_NAME,
      ...fields,
    }),
    signal: AbortSignal.timeout(FORM.TIMEOUT),
  });
  const { success } = await response.json();
  if (!response.ok || !success) throw new Error(`The message was not sent: ${response.status}`);
}

/** The name of the switch. Only the chosen contact is sent, so the switch itself is not. */
const SWITCH = 'contact-type';
/** The ID of the text next to the switch */
const CONTACT_LABEL = 'contact-label';

/** Removes the forbidden characters, and the cursor stays where it was. */
function clean(field, forbidden) {
  const text = field.value.replace(forbidden, '');
  if (text === field.value) return;
  const cursor = field.value.slice(0, field.selectionStart).replace(forbidden, '').length;
  field.value = text;
  field.setSelectionRange(cursor, cursor);
}

/** A name, a phone or an email, and an optional message. They come to our inbox through Web3Forms. */
export function ContactForm() {
  const texts = useTexts().contact.form;
  const [status, setStatus] = useState(STATUS.READY);
  const [contactType, setContactType] = useState(CONTACT_TYPES[0].id);
  const isSending = status === STATUS.SENDING;

  const submit = async (event) => {
    event.preventDefault();
    if (isSending) return;
    const form = event.currentTarget;
    setStatus(STATUS.SENDING);
    try {
      const fields = [...new FormData(form)].filter(([name, value]) => name !== SWITCH && value.trim());
      await send(texts.subject, Object.fromEntries(fields));
      form.reset();
      setContactType(CONTACT_TYPES[0].id);
      setStatus(STATUS.SENT);
    } catch (error) {
      console.error(error);
      setStatus(STATUS.FAILED);
    }
  };

  const showError = ({ currentTarget: field }, { missing, invalid }) =>
    field.setCustomValidity(field.validity.valueMissing ? missing : invalid);
  const hideError = ({ currentTarget }) => currentTarget.setCustomValidity('');

  return (
    <form className="contact-form" onSubmit={submit}>
      <p className="contact-hint">{texts.hint}</p>
      <label>
        <span className="is-required">{texts.name}</span>
        <input
          type="text"
          name="name"
          autoComplete="name"
          required
          pattern={FORM.NAME_PATTERN}
          maxLength={FORM.MAX_NAME}
          onInvalid={(event) => showError(event, { missing: texts.missingName, invalid: texts.missingName })}
          onInput={hideError}
        />
      </label>
      <div role="group" aria-labelledby={CONTACT_LABEL}>
        <div className="contact-choice">
          <span id={CONTACT_LABEL} className="is-required">
            {texts.contact}
          </span>
          <div className="contact-types">
            {CONTACT_TYPES.map(({ id }) => (
              <label key={id}>
                <input
                  type="radio"
                  name={SWITCH}
                  value={id}
                  checked={id === contactType}
                  onChange={() => setContactType(id)}
                />
                <FontAwesomeIcon icon={ICONS[id]} />
                <span>{texts[id].name}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="contact-field">
          <FontAwesomeIcon icon={ICONS[contactType]} />
          {/* The other one keeps its text, but it is neither checked nor sent. */}
          {CONTACT_TYPES.map(({ id, type, pattern, maxLength, forbidden }) => (
            <input
              key={id}
              type={type}
              name={id}
              aria-label={texts[id].label}
              placeholder={texts[id].example}
              autoComplete={type}
              required
              hidden={id !== contactType}
              disabled={id !== contactType}
              pattern={pattern}
              maxLength={maxLength}
              onInvalid={(event) => showError(event, texts[id])}
              onInput={(event) => {
                hideError(event);
                if (forbidden) clean(event.currentTarget, forbidden);
              }}
            />
          ))}
        </div>
      </div>
      <label>
        {texts.message}
        <textarea name="message" rows={FORM.ROWS} maxLength={FORM.MAX_MESSAGE} placeholder={texts.example} />
      </label>
      {/* It is sent with the message, as the proof of the consent. */}
      <label className="contact-consent">
        <input
          type="checkbox"
          name="consent"
          value={texts.consent.sent}
          required
          onInvalid={(event) => showError(event, texts.consent)}
          onInput={hideError}
        />
        <span>
          {texts.consent.text}{' '}
          <a href={PRIVACY_PAGE.path} hrefLang={PRIVACY_PAGE.language} target="_blank" rel="noreferrer">
            {texts.consent.link}
          </a>
        </span>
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
