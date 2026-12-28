/// <reference types="vite/client" />
import '@fontsource/ibm-plex-sans/300.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-sans/700.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';

import React from 'react';
import { createRoot } from 'react-dom/client';
import { DeckApp } from './DeckApp';

(window as unknown as { __DECK_BASE__?: string }).__DECK_BASE__ = import.meta.env.BASE_URL;

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <DeckApp />
  </React.StrictMode>
);

