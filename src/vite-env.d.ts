/// <reference types="vite/client" />

// React 18 ships renderToReadableStream in the browser build; @types/react-dom types it on 'react-dom/server'.
declare module 'react-dom/server.browser' {
  export { renderToReadableStream } from 'react-dom/server';
}
