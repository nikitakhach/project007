const NOTES_KEY = "mynotes_notes";

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

const seedNotes = [
  {
    id: "seed-1",
    userId: "seed-user",
    authorName: "MyNotes Team",
    title: "Write down every thought",
    content:
      "A thought that is not written down is easy to lose. Capture it now, organize it later.",
    visibility: "public",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "seed-2",
    userId: "seed-user",
    authorName: "MyNotes Team",
    title: "Small steps toward a big goal",
    content:
      "Break your goal into small tasks. Progress feels real when you can check something off.",
    visibility: "public",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const getNotes = () => {
  const raw = localStorage.getItem(NOTES_KEY);
  if (!raw) {
    localStorage.setItem(NOTES_KEY, JSON.stringify(seedNotes));
    return seedNotes;
  }
  return JSON.parse(raw);
};

const saveNotes = (notes) =>
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));

const findOwned = (notes, id, userId) => {
  const note = notes.find((n) => n.id === id);
  if (!note) throw new Error("Note not found");
  if (note.userId !== userId) throw new Error("This note is not yours");
  return note;
};

export const notesService = {
  async getAll() {
    await delay(200);
    return getNotes().filter((n) => !n.deletedAt);
  },

  async getTrashed(userId) {
    await delay(100);
    return getNotes()
      .filter((n) => n.userId === userId && n.deletedAt)
      .sort((a, b) => new Date(b.deletedAt) - new Date(a.deletedAt));
  },

  async create({ title, content, visibility, sectionId }, user) {
    await delay();
    const now = new Date().toISOString();
    const note = {
      id: crypto.randomUUID(),
      userId: user.id,
      authorName: user.name,
      title: title.trim(),
      content: content.trim(),
      visibility,
      sectionId: sectionId || null,
      deletedAt: null,
      createdAt: now,
      updatedAt: now,
    };
    saveNotes([note, ...getNotes()]);
    return note;
  },

  async update(id, { title, content, visibility, sectionId }, userId) {
    await delay();
    const notes = getNotes();
    const note = findOwned(notes, id, userId);

    if (note.deletedAt) throw new Error("Note not found");

    const updated = {
      ...note,
      title: title.trim(),
      content: content.trim(),
      visibility,
      sectionId: sectionId || null,
      updatedAt: new Date().toISOString(),
    };
    saveNotes(notes.map((n) => (n.id === id ? updated : n)));
    return updated;
  },

  // Soft delete: moves the note to trash
  async remove(id, userId) {
    await delay(150);
    const notes = getNotes();
    const note = findOwned(notes, id, userId);
    const trashed = { ...note, deletedAt: new Date().toISOString() };
    saveNotes(notes.map((n) => (n.id === id ? trashed : n)));
    return id;
  },

  async restore(id, userId) {
    const notes = getNotes();
    const note = findOwned(notes, id, userId);
    saveNotes(
      notes.map((n) => (n.id === id ? { ...note, deletedAt: null } : n)),
    );
    return id;
  },

  async removePermanently(id, userId) {
    const notes = getNotes();
    findOwned(notes, id, userId);
    saveNotes(notes.filter((n) => n.id !== id));
    return id;
  },

  async clearSection(sectionId, userId) {
    await delay(100);
    const notes = getNotes().map((n) =>
      n.userId === userId && n.sectionId === sectionId
        ? { ...n, sectionId: null }
        : n,
    );
    saveNotes(notes);
    return notes.filter((n) => !n.deletedAt);
  },
};
