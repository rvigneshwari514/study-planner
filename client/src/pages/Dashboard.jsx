import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import SessionCard from '../SessionCard';

const pad = n => String(n).padStart(2, '0');

export default function Dashboard() {
  const [sessions, setSessions] = useState([]);
  const [now, setNow] = useState(new Date());
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => api('/sessions').then(setSessions).catch(e => setError(e.message)).finally(() => setLoading(false));

  useEffect(() => {
    load();
    const timer = setInterval(() => setNow(new Date()), 15000); // refresh reminder labels
    return () => clearInterval(timer);
  }, []);

  // local date and time, so reminders follow the student's clock
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const day = s => s.studyDate.slice(0, 10);

  const todays = sessions.filter(s => day(s) === today);
  const done = todays.filter(s => s.status === 'Completed');
  const minutes = done.reduce((sum, s) => sum + s.duration, 0);
  const overdue = sessions.filter(s => day(s) < today && s.status === 'Pending');
  const others = sessions.filter(s => day(s) !== today && !overdue.includes(s));

  async function act(path, method, body) {
    try { await api(path, method, body); await load(); }
    catch (e) { setError(e.message); }
  }

  const list = (title, items, emptyText) => (
    <section>
      <h2>{title}</h2>
      {!items.length && <p>{emptyText}</p>}
      {items.map(s => (
        <SessionCard key={s._id} session={s}
          label={s.status !== 'Pending' ? '' : day(s) < today ? 'Overdue' : day(s) === today && s.reminderTime <= time ? 'Due Now' : ''}
          onToggle={() => act(`/sessions/${s._id}`, 'PUT', { status: s.status === 'Pending' ? 'Completed' : 'Pending' })}
          onDelete={() => confirm('Delete this session?') && act(`/sessions/${s._id}`, 'DELETE')} />
      ))}
    </section>
  );

  return (
    <main>
      <header>
        <h1>Hello, {localStorage.getItem('name')}</h1>
        <button className="plain" onClick={() => { localStorage.clear(); location.assign('/login'); }}>Log out</button>
      </header>
      <div className="progress">
        <p><strong>{done.length} of {todays.length}</strong> sessions completed today</p>
        <progress value={done.length} max={todays.length || 1} />
        <p>{minutes} minutes studied</p>
      </div>
      <Link className="button" to="/add">Add session</Link>
      {error && <p className="error">{error}</p>}
      {loading ? <p>Loading sessions…</p> : <>
        {list('Today', todays, 'Nothing planned today. Add a session to begin.')}
        {overdue.length > 0 && list('Overdue', overdue)}
        {list('Other days', others, 'No other sessions.')}
      </>}
    </main>
  );
}
