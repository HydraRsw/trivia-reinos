import '@fontsource-variable/rubik';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { fitScreen } from './screen';
import './styles.css';

fitScreen();
addEventListener('resize', fitScreen);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
