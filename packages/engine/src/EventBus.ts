export abstract class StudioEvent {
  public readonly timestamp: number = Date.now();
}

export class DocumentUpdatedEvent extends StudioEvent {
  constructor(public readonly sourceCommandId: string) {
    super();
  }
}

export class BlockCreatedEvent extends StudioEvent {
  constructor(public readonly blockId: string) {
    super();
  }
}

export class BlockDeletedEvent extends StudioEvent {
  constructor(public readonly blockId: string) {
    super();
  }
}

export class SelectionChangedEvent extends StudioEvent {
  constructor(public readonly selectedBlockIds: string[]) {
    super();
  }
}

type EventHandler<T extends StudioEvent> = (event: T) => void;

export class EventBus {
  private listeners: Map<Function, EventHandler<any>[]> = new Map();

  subscribe<T extends StudioEvent>(eventClass: new (...args: any[]) => T, handler: EventHandler<T>): () => void {
    if (!this.listeners.has(eventClass)) {
      this.listeners.set(eventClass, []);
    }
    this.listeners.get(eventClass)!.push(handler);
    
    // Return unsubscribe function
    return () => {
      const handlers = this.listeners.get(eventClass);
      if (handlers) {
        this.listeners.set(eventClass, handlers.filter(h => h !== handler));
      }
    };
  }

  emit<T extends StudioEvent>(event: T): void {
    const eventClass = event.constructor as new (...args: any[]) => T;
    const handlers = this.listeners.get(eventClass);
    if (handlers) {
      handlers.forEach(handler => handler(event));
    }
  }
}
