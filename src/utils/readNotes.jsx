import { STORAGE_KEY } from '../resources/constants';

const readNotes = () => {
  try {
    const savedNotes = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(savedNotes)
      ? savedNotes.filter((note) => note && typeof note.id === 'string')
      : [];
  } catch {
    return [];
  }
};

export default readNotes;
