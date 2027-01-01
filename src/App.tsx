import { useEffect, useState, type CSSProperties } from 'react';
import { Home } from './components/Home';
import { Room } from './components/Room';
import { findRealm } from './data';
import type { Settings } from './game/types';
import { GuestTable } from './net/guest';
import { HostTable } from './net/host';
import { cleanCode } from './net/protocol';
import type { Profile, Table } from './net/table';

const codeInUrl = () => cleanCode(location.hash.slice(1));
const clearUrl = () => history.replaceState(null, '', location.pathname + location.search);

export function App() {
  const [table, setTable] = useState<Table | null>(null);
  const [realm, setRealm] = useState('clasico');
  const [invite, setInvite] = useState(codeInUrl);

  useEffect(() => {
    const onHash = () => setInvite(codeInUrl());
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);

  // Cerrar la pestaña avisa enseguida a los demás.
  useEffect(() => {
    if (!table) return;
    const bye = () => table.close();
    addEventListener('pagehide', bye);
    return () => removeEventListener('pagehide', bye);
  }, [table]);

  const leave = () => {
    table?.close();
    setTable(null);
    setInvite('');
    clearUrl();
  };

  const host = (me: Profile, settings: Settings, online: boolean) => {
    clearUrl();
    setTable(new HostTable(me, settings, online));
  };
  const join = (me: Profile, code: string) => {
    history.replaceState(null, '', `#${code}`);
    setTable(new GuestTable(code, me));
  };

  const style = { '--wall': findRealm(realm)?.color } as CSSProperties;
  return (
    <div className="stage" style={style}>
      {table
        ? <Room table={table} onLeave={leave} onRealm={setRealm} />
        : <Home key={invite} realm={realm} onRealm={setRealm} invite={invite} onHost={host} onJoin={join} />}
    </div>
  );
}
