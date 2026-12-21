import { useEffect, useMemo, useState } from 'react';
import Icon from './components/Icon';
import NoteCard from './components/NoteCard';
import NoteEditor from './components/NoteEditor';
import { filterAndSortNotes, readNotes, saveNotes } from './utils/index';

const App = () => {
  const [notes, setNotes] = useState(readNotes);
  const [query, setQuery] = useState('');
  const [editorNote, setEditorNote] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const filteredNotes = useMemo(() => filterAndSortNotes(notes, query), [notes, query]);

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        document.querySelector('.search-box input')?.focus();
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const closeEditor = () => {
    setEditorNote(null);
    setIsCreating(false);
  };

  const saveNote = (note) => {
    if (note.id) {
      setNotes((current) => current.map((item) => (item.id === note.id ? note : item)));
    } else {
      setNotes((current) => [{ ...note, id: crypto.randomUUID() }, ...current]);
    }
    closeEditor();
  };

  const deleteNote = (id) => {
    setNotes((current) => current.filter((note) => note.id !== id));
    closeEditor();
  };

  const togglePin = (id) => {
    setNotes((current) =>
      current.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned, updatedAt: Date.now() } : note,
      ),
    );
  };

  const createNote = () => {
    setEditorNote(null);
    setIsCreating(true);
  };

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
        <button className="nav-item active" aria-current="page">
          <Icon name="notes" size={17} /> Toutes les notes
          <span className="note-count">{notes.length}</span>
        </button>
        <button className="new-note-sidebar" onClick={createNote}>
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
          <button className="create-button" onClick={createNote}>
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
            {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'}
          </span>
        </section>
        {filteredNotes.length > 0 ? (
          <section className="notes-grid" aria-label="Liste des notes">
            {filteredNotes.map((note) => (
              <NoteCard key={note.id} note={note} onEdit={setEditorNote} onPin={togglePin} />
            ))}
            <button className="add-card" onClick={createNote}>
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
              <button className="create-button" onClick={createNote}>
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
          onClose={closeEditor}
        />
      )}
    </div>
  );
};

export default App;
