import React from 'react';
import { createRoot } from 'react-dom/client';
import LangProvider from './LangProvider.jsx';
import PronunciationPage from './PronunciationPage.jsx';
import './fonts.js';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <LangProvider>
    <PronunciationPage />
  </LangProvider>,
);
