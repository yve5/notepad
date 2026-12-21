import { COLORS } from '../resources/constants';
import { formatDate } from '../utils/index';
import Icon from './Icon';

const NoteCard = ({ note, onEdit, onPin }) => {
  const color = COLORS.find((item) => item.id === note.color)?.value || COLORS[0].value;
  return (
    <article
      className={`note-card${note.pinned ? ' is-pinned' : ''}`}
      style={{ '--note-color': color }}
    >
      <button
        className="card-open"
        onClick={() => onEdit(note)}
        aria-label={`Modifier ${note.title || 'la note'}`}
      >
        <span className="note-meta">
          <span>{formatDate(note.updatedAt)}</span>
          {note.pinned && (
            <span className="pinned-label">
              <Icon name="pin" size={13} /> Épinglée
            </span>
          )}
        </span>
        <h3>{note.title || 'Sans titre'}</h3>
        <p>{note.content || <span className="muted">Aucun contenu</span>}</p>
      </button>
      <button
        className={`pin-button${note.pinned ? ' active' : ''}`}
        onClick={() => onPin(note.id)}
        aria-label={note.pinned ? 'Désépingler la note' : 'Épingler la note'}
        aria-pressed={Boolean(note.pinned)}
      >
        <Icon name="pin" size={16} />
      </button>
    </article>
  );
};

export default NoteCard;
