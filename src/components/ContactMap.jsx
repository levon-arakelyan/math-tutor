import { useState } from 'react';
import { MAP_EMBED_URL } from '../config/site.js';
import { useTexts } from '../hooks/usePage.jsx';

/** Google gets the address of the visitor from the map, so it is loaded only after a click. */
export function ContactMap() {
  const { map, showMap, mapNote } = useTexts().contact;
  const [isShown, setIsShown] = useState(false);
  if (isShown) return <iframe src={MAP_EMBED_URL} title={map} allowFullScreen />;
  return (
    <div className="contact-map">
      <button type="button" className="button is-line" onClick={() => setIsShown(true)}>
        {showMap}
      </button>
      <small>{mapNote}</small>
    </div>
  );
}
