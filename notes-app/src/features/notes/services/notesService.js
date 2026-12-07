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

export const notesService = {
  async getAll() {
    await delay(200);
    return getNotes();
  },

  async create({ title, content, visibility }, user) {
    await delay();
    const now = new Date().toISOString();
    const note = {
      id: crypto.randomUUID(),
      userId: user.id,
      authorName: user.name,
      title: title.trim(),
      content: content.trim(),
      visibility,
      createdAt: now,
      updatedAt: now,
    };
    saveNotes([note, ...getNotes()]);
    return note;
  },

  async update(id, { title, content, visibility }, userId) {
    await delay();
    const notes = getNotes();
    const note = notes.find((n) => n.id === id);

    if (!note) throw new Error("Note not found");
    if (note.userId !== userId) throw new Error("You cannot edit this note");

    const updated = {
      ...note,
      title: title.trim(),
      content: content.trim(),
      visibility,
      updatedAt: new Date().toISOString(),
    };
    saveNotes(notes.map((n) => (n.id === id ? updated : n)));
    return updated;
  },

  async remove(id, userId) {
    await delay();
    const notes = getNotes();
    const note = notes.find((n) => n.id === id);

    if (!note) throw new Error("Note not found");
    if (note.userId !== userId) throw new Error("You cannot delete this note");

    saveNotes(notes.filter((n) => n.id !== id));
    return id;
  },
};
