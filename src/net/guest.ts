import type { DataConnection, Peer } from 'peerjs';
import type { Action } from '../game/types';
import { PING_EVERY, SILENCE_LIMIT, peerId, type ToGuest, type ToHost } from './protocol';
import { Table, type Profile } from './table';

const GIVE_UP = 60000;
const ATTEMPT = 15000;

/** Identidad secreta de esta pestaña: permite volver a la misma silla tras un corte. */
function myToken(): string {
  const key = 'trivia-reinos:token';
  try {
    const saved = sessionStorage.getItem(key);
    if (saved) return saved;
    const token = crypto.randomUUID();
    sessionStorage.setItem(key, token);
    return token;
  } catch {
    return crypto.randomUUID();
  }
}

export class GuestTable extends Table {
  private peer: Peer | null = null;
  private conn: DataConnection | null = null;
  private heard = Date.now();
  private lostAt = 0;
  private token = myToken();
  private clock: ReturnType<typeof setInterval>;
  private retry: ReturnType<typeof setTimeout> | undefined;

  constructor(code: string, private me: Profile) {
    super({ code });
    this.clock = setInterval(() => this.beat(), PING_EVERY);
    void this.connect();
  }

  private async connect() {
    this.heard = Date.now();
    this.peer?.destroy();
    this.conn = null;
    try {
      const { Peer } = await import('peerjs');
      if (this.snapshot.status === 'closed') return;
      const peer = (this.peer = new Peer());
      const current = () => this.peer === peer;
      peer.on('open', () => {
        if (!current() || this.conn) return;
        const conn = (this.conn = peer.connect(peerId(this.snapshot.code), { serialization: 'json', reliable: true }));
        conn.on('open', () => this.say({ t: 'hello', token: this.token, ...this.me }));
        conn.on('data', (raw) => current() && this.hear(raw as ToGuest));
        conn.on('close', () => current() && this.lost('Se perdió la conexión con la sala.'));
      });
      peer.on('error', (error) => {
        if (!current()) return;
        // Con la partida en marcha, un fallo del servidor de encuentro no importa.
        if (this.conn?.open) return console.warn(error);
        this.lost(error.type === 'peer-unavailable'
          ? 'No existe una sala con ese código. Revísalo con quien la creó.'
          : 'No se pudo conectar con la sala. Revisa tu conexión.');
      });
    } catch (error) {
      console.error(error);
      this.lost('No se pudo conectar. Revisa tu conexión.');
    }
  }

  private hear(m: ToGuest) {
    this.heard = Date.now();
    if (m.t === 'deny') this.end(m.reason);
    if (m.t === 'bye') this.end('El anfitrión cerró la sala.');
    if (m.t === 'state') {
      this.lostAt = 0;
      this.patch({ status: 'ok', error: '', you: m.you, view: m.view, at: Date.now() });
    }
  }

  private lost(reason: string) {
    const { status, view } = this.snapshot;
    if (status === 'closed' || this.retry) return;
    if (!view) return this.end(reason);
    this.lostAt ||= Date.now();
    if (Date.now() - this.lostAt > GIVE_UP) return this.end('Se perdió la conexión con la sala.');
    this.patch({ status: 'reconnecting' });
    this.retry = setTimeout(() => {
      this.retry = undefined;
      void this.connect();
    }, 2000);
  }

  private beat() {
    const limit = this.conn?.open ? SILENCE_LIMIT : ATTEMPT;
    if (Date.now() - this.heard > limit) this.lost('La sala no responde. Puede que una red esté bloqueando la conexión.');
    else this.say({ t: 'ping' });
  }

  private say(m: ToHost) {
    if (this.conn?.open) this.conn.send(m);
  }

  private end(error: string) {
    this.patch({ status: 'closed', error });
    this.close();
  }

  send(action: Action) {
    this.say({ t: 'act', action });
  }

  close() {
    clearInterval(this.clock);
    clearTimeout(this.retry);
    this.snapshot = { ...this.snapshot, status: 'closed' };
    const peer = this.peer;
    this.peer = null;
    peer?.destroy();
  }
}
