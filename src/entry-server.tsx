import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
export { ROUTES, SITE_ORIGIN } from './routes';

export function render(url = '/'): string {
  return renderToString(
    <StrictMode>
      <App initialPath={url} />
    </StrictMode>
  );
}
