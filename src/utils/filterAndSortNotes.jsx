const filterAndSortNotes = (notes, query) => {
  const normalizedQuery = query.trim().toLocaleLowerCase('fr');
  return notes
    .filter(
      (note) =>
        !normalizedQuery ||
        `${note.title || ''} ${note.content || ''}`
          .toLocaleLowerCase('fr')
          .includes(normalizedQuery),
    )
    .sort(
      (first, second) =>
        Number(Boolean(second.pinned)) - Number(Boolean(first.pinned)) ||
        (second.updatedAt || 0) - (first.updatedAt || 0),
    );
};

export default filterAndSortNotes;
