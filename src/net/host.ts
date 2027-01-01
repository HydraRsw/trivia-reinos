import type { DataConnection, Peer } from 'peerjs';
import { MAX_PLAYERS, act, addPlayer, newGame, setConnected, tick, viewFor } from '../game/engine';
import type { Action, Game, Settings } from '../game/types';
import { SILENCE_LIMIT, newCode, parseToHost, peerId, type ToGuest } from './protocol';
import { Table, type Profile } from './table';

const SEEN = 'trivia-reinos:vistas';
const ME = 'p1';

function loadSeen(): string[] {
  try {
    const list = JSON.parse(localStorage.getItem(SEEN) ?? '[]');
    return Array.isArray(list) ? list.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

interface Guest {
  id: string;
  conn: DataConnection;
  heard: number;
}

/** Lleva la partida. Sin `online` es una partida en solitario. */
export class HostTable extends Table {
  private game: Game;
  private guests = new Map<string, Guest>(); // por token secreto
  private ids = new Map<string, string>(); // token -> jugador, para poder volver
  private nextId = 2;
  private peer: Peer | null = null;
  private clock: ReturnType<typeof setInterval>;
  private closed = false;

  constructor(me: Profile, settings: Settings, online: boolean) {
    super({ isHost: true, you: ME });
    this.game = addPlayer(newGame(settings, !online, loadSeen()), ME, me.name, me.avatar);
    this.clock = setInterval(() => this.beat(), 200);
    if (online) this.open().catch((e) => this.fail(e));
    else this.publish('ok');
  }

  private async open(attempt = 0): Promise<void> {
    const { Peer } = await import('peerjs');
    if (this.closed) return;
    const code = newCode();
    const peer = (this.peer = new Peer(peerId(code)));
    peer.on('open', () => {
      this.patch({ code });
      this.publish('ok');
    });
    peer.on('connection', (conn) => this.greet(conn));
    // Si se cae el servidor de encuentro, la partida sigue; solo se necesita para que entre más gente.
    peer.on('disconnected', () => {
      if (!this.closed && this.snapshot.status === 'ok') setTimeout(() => !peer.destroyed && peer.reconnect(), 2000);
    });
    peer.on('error', (error) => {
      if (this.snapshot.status === 'ok') return console.warn(error);
      peer.destroy();
      if (error.type === 'unavailable-id' && attempt < 5) void this.open(attempt + 1);
      else this.fail(error);
    });
  }

  private fail(error: unknown) {
    console.error(error);
    if (!this.closed) this.patch({ status: 'closed', error: 'No se pudo abrir la sala. Revisa tu conexión e intenta otra vez.' });
  }

  private greet(conn: DataConnection) {
    let token = '';
    const say = (m: ToGuest) => conn.open && conn.send(m);
    conn.on('data', (raw) => {
      const m = parseToHost(raw);
      if (!m || this.closed) return;
      if (m.t === 'hello' && !token) {
        const reason = this.admit(m.token, m.name, m.avatar, conn);
        if (reason) return void say({ t: 'deny', reason });
        token = m.token;
        return this.publish();
      }
      const guest = this.guests.get(token);
      if (!guest || guest.conn !== conn) return;
      guest.heard = Date.now();
      if (m.t === 'ping') say({ t: 'pong' });
      if (m.t === 'act') this.apply(guest.id, m.action);
    });
    conn.on('close', () => this.drop(token, conn));
    conn.on('error', () => this.drop(token, conn));
  }

  /** Devuelve el motivo si no puede entrar. */
  private admit(token: string, name: string, avatar: string, conn: DataConnection): string {
    const known = this.ids.get(token);
    const seated = known && this.game.players.some((p) => p.id === known);
    if (seated) {
      const old = this.guests.get(token);
      this.guests.set(token, { id: known, conn, heard: Date.now() });
      old?.conn.close();
      this.game = setConnected(this.game, known, true, Date.now());
      return '';
    }
    if (this.game.phase !== 'lobby') return 'La partida ya empezó. Pide que te avisen cuando termine.';
    if (this.game.players.length >= MAX_PLAYERS) return `La sala está llena (máximo ${MAX_PLAYERS}).`;
    const id = `p${this.nextId++}`;
    this.ids.set(token, id);
    this.guests.set(token, { id, conn, heard: Date.now() });
    let unique = name;
    for (let i = 2; this.game.players.some((p) => p.name === unique); i++) unique = `${name} ${i}`;
    this.game = addPlayer(this.game, id, unique, avatar);
    return '';
  }

  private drop(token: string, conn: DataConnection) {
    const guest = this.guests.get(token);
    if (!guest || guest.conn !== conn || this.closed) return;
    this.guests.delete(token);
    this.game = setConnected(this.game, guest.id, false, Date.now());
    this.publish();
  }

  private beat() {
    const now = Date.now();
    for (const [token, guest] of this.guests) {
      if (now - guest.heard > SILENCE_LIMIT) {
        guest.conn.close();
        this.drop(token, guest.conn);
      }
    }
    this.update(tick(this.game, now));
  }

  private apply(id: string, action: Action) {
    this.update(act(this.game, id, action, Date.now()));
  }

  private update(next: Game) {
    if (next === this.game) return;
    if (next.used.length !== this.game.used.length) {
      try {
        localStorage.setItem(SEEN, JSON.stringify(next.used));
      } catch { /* sin almacenamiento solo se pierde la memoria de preguntas */ }
    }
    this.game = next;
    this.publish();
  }

  private publish(status = this.snapshot.status) {
    const now = Date.now();
    this.patch({ status, view: viewFor(this.game, ME, now), at: now });
    for (const { id, conn } of this.guests.values()) {
      if (conn.open) conn.send({ t: 'state', you: id, view: viewFor(this.game, id, now) } satisfies ToGuest);
    }
  }

  send(action: Action) {
    this.apply(ME, action);
  }

  close() {
    this.closed = true;
    clearInterval(this.clock);
    for (const { conn } of this.guests.values()) if (conn.open) conn.send({ t: 'bye' } satisfies ToGuest);
    // Un instante para que salga la despedida.
    setTimeout(() => this.peer?.destroy(), 300);
  }
}
