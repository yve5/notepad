import { STORAGE_KEY } from '../resources/constants';

const saveNotes = (notes) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));

export default saveNotes;
