// core/events/EventBus.ts
type EventHandler = (...args: any[]) => void;

class EventBus {
  private listeners: Map<string, EventHandler[]> = new Map();

  on(event: string, handler: EventHandler) {
    const handlers = this.listeners.get(event) || [];
    this.listeners.set(event, [...handlers, handler]);
  }

  emit(event: string, ...args: any[]) {
    const handlers = this.listeners.get(event) || [];
    handlers.forEach((fn) => fn(...args));
  }
}

export const eventBus = new EventBus();