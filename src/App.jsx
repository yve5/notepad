import React, { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'notes-app-v1';
const COLORS = [
  { id: 'cream', label: 'Crème', value: '#fffdf8' },
  { id: 'sage', label: 'Sauge', value: '#e8eee5' },
  { id: 'lavender', label: 'Lavande', value: '#efebf5' },
  { id: 'peach', label: 'Pêche', value: '#f8ebe3' },
  { id: 'blue', label: 'Bleu ciel', value: '#e8eff4' },
];

function readNotes() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved)
      ? saved.filter((note) => note && typeof note.id === 'string')
      : [];
  } catch {
    return [];
  }
}

function formatDate(timestamp) {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
  }).format(new Date(timestamp));
}

function Icon({ name, size = 18 }) {
  const paths = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    plus: (
      <>
        <path d="M12 5v14M5 12h14" />
      </>
    ),
    pin: (
      <>
        <path d="m16 3 5 5-4 1-4 5-1 4-2-2-2-2 4-1 5-4z" />
        <path d="m9 15-5 6" />
      </>
    ),
    trash: (
      <>
        <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v7m6-7v7" />
      </>
    ),
    close: (
      <>
        <path d="m18 6-12 12M6 6l12 12" />
      </>
    ),
    notes: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="3" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
  };
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function NoteCard({ note, onEdit, onPin }) {
  const color =
    COLORS.find((item) => item.id === note.color)?.value || COLORS[0].value;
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
        aria-pressed={note.pinned}
      >
        <Icon name="pin" size={16} />
      </button>
    </article>
  );
}

function NoteEditor({ note, onSave, onDelete, onClose }) {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [color, setColor] = useState(note?.color || 'cream');
  const [pinned, setPinned] = useState(note?.pinned || false);

  useEffect(() => {
    function handleKey(event) {
      if (event.key === 'Escape') onClose();
      if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') save();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  function save() {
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
  }

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) save();
      }}
    >
      <section
        className="editor"
        role="dialog"
        aria-modal="true"
        aria-label={note ? 'Modifier la note' : 'Nouvelle note'}
        style={{
          '--note-color': COLORS.find((item) => item.id === color)?.value,
        }}
      >
        <header className="editor-header">
          <span className="editor-date">
            {note
              ? `Modifiée le ${formatDate(note.updatedAt)}`
              : 'Nouvelle note'}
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
            <button
              className="icon-button"
              onClick={save}
              aria-label="Enregistrer et fermer"
            >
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
          <div
            className="color-picker"
            role="group"
            aria-label="Couleur de la note"
          >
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
}

export default function App() {
  const [notes, setNotes] = useState(readNotes);
  const [query, setQuery] = useState('');
  const [editorNote, setEditorNote] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const filteredNotes = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase('fr');
    return notes
      .filter(
        (note) =>
          !normalized ||
          `${note.title} ${note.content}`
            .toLocaleLowerCase('fr')
            .includes(normalized)
      )
      .sort(
        (a, b) =>
          Number(b.pinned) - Number(a.pinned) || b.updatedAt - a.updatedAt
      );
  }, [notes, query]);

  function saveNote(note) {
    if (note.id)
      setNotes((current) =>
        current.map((item) => (item.id === note.id ? note : item))
      );
    else
      setNotes((current) => [{ ...note, id: crypto.randomUUID() }, ...current]);
    setEditorNote(null);
    setIsCreating(false);
  }

  function deleteNote(id) {
    setNotes((current) => current.filter((note) => note.id !== id));
    setEditorNote(null);
  }
  function togglePin(id) {
    setNotes((current) =>
      current.map((note) =>
        note.id === id
          ? { ...note, pinned: !note.pinned, updatedAt: Date.now() }
          : note
      )
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#accueil" aria-label="Notes, accueil">
          <span className="brand-mark">
            <Icon name="notes" size={20} />
          </span>
          <span>
            papier<span className="brand-period">.</span>
          </span>
        </a>
        <div className="sidebar-section-label">ESPACE PERSONNEL</div>
        <button className="nav-item active">
          <Icon name="notes" size={17} /> Toutes les notes{' '}
          <span className="note-count">{notes.length}</span>
        </button>
        <button
          className="new-note-sidebar"
          onClick={() => setIsCreating(true)}
        >
          <Icon name="plus" size={17} /> Créer une note
        </button>
        <div className="sidebar-bottom">
          <span className="avatar">Y</span>
          <div>
            <strong>Mon espace</strong>
            <small>Vos idées, à vous</small>
          </div>
          <span className="status-dot" />
        </div>
      </aside>

      <main className="main-content" id="accueil">
        <header className="topbar">
          <div className="breadcrumb">
            Mon espace <span>/</span> <strong>Toutes les notes</strong>
          </div>
          <div className="topbar-date">
            {new Intl.DateTimeFormat('fr-FR', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
            }).format(new Date())}
          </div>
        </header>
        <section className="page-heading">
          <div>
            <div className="eyebrow">VOTRE ESPACE PERSONNEL</div>
            <h1>
              Toutes les notes<span className="heading-dot">.</span>
            </h1>
            <p className="page-description">Un endroit pour chaque idée.</p>
          </div>
          <button className="create-button" onClick={() => setIsCreating(true)}>
            <Icon name="plus" size={17} /> Nouvelle note
          </button>
        </section>
        <section className="toolbar" aria-label="Outils des notes">
          <div className="search-box">
            <Icon name="search" size={18} />
            <input
              type="search"
              placeholder="Rechercher une note…"
              aria-label="Rechercher dans les notes"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <kbd>⌘ K</kbd>
          </div>
          <span className="results-count">
            {filteredNotes.length}{' '}
            {filteredNotes.length === 1 ? 'note' : 'notes'}
          </span>
        </section>
        {filteredNotes.length > 0 ? (
          <section className="notes-grid" aria-label="Liste des notes">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={setEditorNote}
                onPin={togglePin}
              />
            ))}
            <button className="add-card" onClick={() => setIsCreating(true)}>
              <span className="add-card-icon">
                <Icon name="plus" size={19} />
              </span>
              <span>Une nouvelle idée ?</span>
              <small>Créer une note</small>
            </button>
          </section>
        ) : (
          <section className="empty-state">
            <span className="empty-icon">
              <Icon name={query ? 'search' : 'notes'} size={25} />
            </span>
            <h2>{query ? 'Aucun résultat' : 'La page est encore blanche'}</h2>
            <p>
              {query
                ? 'Essayez un autre mot-clé.'
                : 'Gardez ici vos pensées, vos projets et tout ce qui mérite d’être retenu.'}
            </p>
            {query ? (
              <button className="text-button" onClick={() => setQuery('')}>
                Effacer la recherche
              </button>
            ) : (
              <button
                className="create-button"
                onClick={() => setIsCreating(true)}
              >
                <Icon name="plus" size={17} /> Écrire ma première note
              </button>
            )}
          </section>
        )}
        <footer className="page-footer">
          <span>Fait pour les idées qui comptent.</span>
          <span>
            Enregistré automatiquement <span className="saved-dot" />
          </span>
        </footer>
      </main>
      {(editorNote || isCreating) && (
        <NoteEditor
          key={editorNote?.id || 'new'}
          note={editorNote}
          onSave={saveNote}
          onDelete={deleteNote}
          onClose={() => {
            setEditorNote(null);
            setIsCreating(false);
          }}
        />
      )}
    </div>
  );
}
