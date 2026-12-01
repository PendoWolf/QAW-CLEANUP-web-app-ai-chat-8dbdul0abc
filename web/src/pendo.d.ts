// The Pendo agent is loaded by the Pendo install snippet, so it may be missing at runtime.
interface Window {
  pendo?: {
    trackAgent: (eventType: string, metadata: object) => void;
  };
}
