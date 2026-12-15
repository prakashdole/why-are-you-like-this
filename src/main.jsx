import '@fontsource-variable/bricolage-grotesque/opsz.css';
import '@fontsource-variable/caveat';
import '@fontsource/comic-neue/700.css';
import './index.css';

import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { ChaosProvider } from './lib/chaos.jsx';

// The reset button bumps `run`, which remounts everything: a clean replay of the whole experience.
function Root() {
  const [run, setRun] = useState(0);
  return (
    <ChaosProvider key={run} onReset={() => setRun((n) => n + 1)}>
      <App />
    </ChaosProvider>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
