import { renderToString } from 'react-dom/server';

import App from '../src/App';
import { ErrorBoundary } from '../src/components/error-boundary';

export function renderHomepage() {
  // App's Wouter instance uses the browser-location hook. Its server snapshot
  // reads location.pathname, so provide the build-time route without emulating
  // a browser or changing the application's routing behavior.
  Object.defineProperty(globalThis, 'location', {
    configurable: true,
    value: {
      pathname: '/',
      search: '',
    },
  });

  return renderToString(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>,
  );
}