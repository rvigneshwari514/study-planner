import { Link } from 'react-router-dom';

export default function SessionCard({ session: s, label, onToggle, onDelete }) {
  return (
    <article className={`${s.status} ${label.replace(' ', '')}`}>
      <time>{s.reminderTime}</time>
      <div>
        <h3>{s.subject}: {s.topic}</h3>
        <p>{s.studyDate.slice(0, 10)}, {s.duration} min, {s.status} {label && <mark>{label}</mark>}</p>
        <button onClick={onToggle}>{s.status === 'Pending' ? 'Mark completed' : 'Back to pending'}</button>
        <Link to={`/edit/${s._id}`}>Edit</Link>
        <button className="plain" onClick={onDelete}>Delete</button>
      </div>
    </article>
  );
}
