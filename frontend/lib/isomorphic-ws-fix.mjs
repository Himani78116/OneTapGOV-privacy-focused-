// WebSocket shim for Midnight SDK compatibility with Next.js
// The SDK uses isomorphic-ws which bundles a broken WebSocket for browser targets
export default globalThis.WebSocket;
export const WebSocket = globalThis.WebSocket;
