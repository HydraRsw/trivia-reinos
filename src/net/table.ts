import type { Action, View } from '../game/types';

export interface Snapshot {
  status: 'connecting' | 'ok' | 'reconnecting' | 'closed';
  error: string;
  code: string;
  you: string;
  isHost: boolean;
  view: View | null;
  /** Momento local en que llegó la vista, para contar el tiempo sin comparar relojes. */
  at: number;
}

export interface Profile {
  name: string;
  avatar: string;
}

/** Una mesa de juego vista desde la interfaz, sea local, anfitriona o invitada. */
export abstract class Table {
  protected snapshot: Snapshot;
  private listeners = new Set<() => void>();

  constructor(initial: Partial<Snapshot>) {
    this.snapshot = { status: 'connecting', error: '', code: '', you: '', isHost: false, view: null, at: 0, ...initial };
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => void this.listeners.delete(listener);
  };
  get = () => this.snapshot;

  protected patch(change: Partial<Snapshot>) {
    this.snapshot = { ...this.snapshot, ...change };
    this.listeners.forEach((l) => l());
  }

  abstract send(action: Action): void;
  abstract close(): void;
}
