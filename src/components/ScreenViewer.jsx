import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useEffect, useRef } from 'react';
import { ICONS } from '../config/icons.js';
import { getViewImage, PLATFORM_VIEW_SIZE, PLATFORM_VIEWS } from '../content/platform.js';
import { TEXTS } from '../content/texts.js';

const STEPS = { ArrowLeft: -1, ArrowRight: 1 };

/** A picture of the platform over the whole window. The browser's dialog handles Esc and the focus. */
export function ScreenViewer({ viewId, onChange, onClose }) {
  const texts = TEXTS.platform.viewer;
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const index = PLATFORM_VIEWS.findIndex(({ id }) => id === viewId);
  const { name, alt } = PLATFORM_VIEWS[index];

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal();
    closeRef.current.focus();
  }, []);

  const close = () => dialogRef.current.close();
  const go = (step) => {
    const { length } = PLATFORM_VIEWS;
    onChange(PLATFORM_VIEWS[(index + step + length) % length].id);
  };

  return (
    <dialog
      ref={dialogRef}
      className="viewer is-dark"
      aria-label={texts.label}
      onClose={onClose}
      onKeyDown={(event) => {
        const step = STEPS[event.key];
        if (!step) return;
        event.preventDefault();
        go(step);
      }}
    >
      <div className="viewer-bar">
        <p aria-live="polite">{name}</p>
        <button type="button" aria-label={texts.previous} onClick={() => go(STEPS.ArrowLeft)}>
          <FontAwesomeIcon icon={ICONS.PREVIOUS} />
        </button>
        <button type="button" aria-label={texts.next} onClick={() => go(STEPS.ArrowRight)}>
          <FontAwesomeIcon icon={ICONS.NEXT} />
        </button>
        <button ref={closeRef} type="button" aria-label={texts.close} onClick={close}>
          <FontAwesomeIcon icon={ICONS.CLOSE} />
        </button>
      </div>
      {/* The key: each picture starts from its left side. A click next to the picture closes it. */}
      <div
        key={viewId}
        className="viewer-picture"
        onClick={({ target, currentTarget }) => target === currentTarget && close()}
      >
        <img src={getViewImage(viewId)} alt={alt} {...PLATFORM_VIEW_SIZE} />
      </div>
    </dialog>
  );
}
