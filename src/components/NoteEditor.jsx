import { useEffect, useState } from 'react';
import { COLORS } from '../resources/constants';
import { formatDate } from '../utils/index';
import Icon from './Icon';

const NoteEditor = ({ note, onSave, onDelete, onClose }) => {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [color, setColor] = useState(note?.color || 'cream');
  const [pinned, setPinned] = useState(Boolean(note?.pinned));

  const save = () => {
    if (!title.trim() && !content.trim()) {
      onClose();
      return;
    }
    onSave({
      ...note,
      title: title.trim(),
      content: content.trim(),
      color,
      pinned,
      updatedAt: Date.now(),
    });
  };

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
      if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
        save();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          save();
        }
      }}
    >
      <section
        className="editor"
        role="dialog"
        aria-modal="true"
        aria-label={note ? 'Modifier la note' : 'Nouvelle note'}
        style={{ '--note-color': COLORS.find((item) => item.id === color)?.value }}
      >
        <header className="editor-header">
          <span className="editor-date">
            {note ? `Modifiée le ${formatDate(note.updatedAt)}` : 'Nouvelle note'}
          </span>
          <div className="editor-actions">
            {note && (
              <button
                className="icon-button danger"
                onClick={() => onDelete(note.id)}
                aria-label="Supprimer la note"
              >
                <Icon name="trash" />
              </button>
            )}
            <button
              className={`icon-button${pinned ? ' selected' : ''}`}
              onClick={() => setPinned(!pinned)}
              aria-label={pinned ? 'Désépingler' : 'Épingler'}
              aria-pressed={pinned}
            >
              <Icon name="pin" />
            </button>
            <button className="icon-button" onClick={save} aria-label="Enregistrer et fermer">
              <Icon name="close" />
            </button>
          </div>
        </header>
        <input
          className="title-input"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Titre"
          aria-label="Titre de la note"
          autoFocus
        />
        <textarea
          className="content-input"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Laissez vos idées prendre forme…"
          aria-label="Contenu de la note"
        />
        <footer className="editor-footer">
          <div className="color-picker" role="group" aria-label="Couleur de la note">
            {COLORS.map((item) => (
              <button
                key={item.id}
                className={`color-choice${color === item.id ? ' chosen' : ''}`}
                style={{ '--swatch': item.value }}
                onClick={() => setColor(item.id)}
                aria-label={item.label}
                aria-pressed={color === item.id}
              >
                {color === item.id && <Icon name="check" size={13} />}
              </button>
            ))}
          </div>
          <button className="save-button" onClick={save}>
            Terminé <span>⌘ ↵</span>
          </button>
        </footer>
      </section>
    </div>
  );
};

export default NoteEditor;
