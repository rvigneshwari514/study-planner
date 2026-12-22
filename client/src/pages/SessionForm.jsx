import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';

const empty = { subject: '', topic: '', studyDate: '', duration: '', reminderTime: '' };

export default function SessionForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return setForm(empty);
    api(`/sessions/${id}`)
      .then(s => setForm({ ...s, studyDate: s.studyDate.slice(0, 10) }))
      .catch(err => setError(err.message));
  }, [id]);

  const bind = key => ({ value: form[key], required: true, onChange: e => setForm({ ...form, [key]: e.target.value }) });

  async function submit(e) {
    e.preventDefault();
    if (!form.subject.trim() || !form.topic.trim()) return setError('Subject and topic are required');
    if (Number(form.duration) <= 0) return setError('Duration must be greater than 0');
    try {
      await api(id ? `/sessions/${id}` : '/sessions', id ? 'PUT' : 'POST', form);
      navigate('/');
    } catch (err) { setError(err.message); }
  }

  return (
    <main className="narrow">
      <h1>{id ? 'Edit session' : 'Add session'}</h1>
      <form onSubmit={submit}>
        <label>Subject<input {...bind('subject')} /></label>
        <label>Topic<input {...bind('topic')} /></label>
        <label>Study date<input type="date" {...bind('studyDate')} /></label>
        <label>Duration (minutes)<input type="number" min="1" {...bind('duration')} /></label>
        <label>Reminder time<input type="time" {...bind('reminderTime')} /></label>
        {error && <p className="error">{error}</p>}
        <button>Save session</button>
      </form>
      <p><Link to="/">Cancel</Link></p>
    </main>
  );
}
