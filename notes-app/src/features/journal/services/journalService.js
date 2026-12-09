const JOURNAL_KEY = "mynotes_journal";

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

const getEntries = () => JSON.parse(localStorage.getItem(JOURNAL_KEY) || "[]");
const saveEntries = (entries) =>
  localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries));

const findOwned = (entries, id, userId) => {
  const entry = entries.find((e) => e.id === id);
  if (!entry) throw new Error("Entry not found");
  if (entry.userId !== userId) throw new Error("This entry is not yours");
  return entry;
};

export const journalService = {
  async getAll(userId) {
    await delay(150);
    return getEntries().filter((e) => e.userId === userId && !e.deletedAt);
  },

  async getTrashed(userId) {
    await delay(100);
    return getEntries()
      .filter((e) => e.userId === userId && e.deletedAt)
      .sort((a, b) => new Date(b.deletedAt) - new Date(a.deletedAt));
  },

  async create({ mood, content }, userId) {
    await delay();
    const now = new Date().toISOString();
    const entry = {
      id: crypto.randomUUID(),
      userId,
      mood,
      content: content.trim(),
      deletedAt: null,
      createdAt: now,
      updatedAt: now,
    };
    saveEntries([entry, ...getEntries()]);
    return entry;
  },

  async update(id, { mood, content }, userId) {
    await delay();
    const entries = getEntries();
    const entry = findOwned(entries, id, userId);
    const updated = {
      ...entry,
      mood,
      content: content.trim(),
      updatedAt: new Date().toISOString(),
    };
    saveEntries(entries.map((e) => (e.id === id ? updated : e)));
    return updated;
  },

  // Soft delete: moves the entry to trash
  async remove(id, userId) {
    await delay(100);
    const entries = getEntries();
    const entry = findOwned(entries, id, userId);
    const trashed = { ...entry, deletedAt: new Date().toISOString() };
    saveEntries(entries.map((e) => (e.id === id ? trashed : e)));
    return id;
  },

  async restore(id, userId) {
    const entries = getEntries();
    const entry = findOwned(entries, id, userId);
    saveEntries(
      entries.map((e) => (e.id === id ? { ...entry, deletedAt: null } : e)),
    );
    return id;
  },

  async removePermanently(id, userId) {
    const entries = getEntries();
    findOwned(entries, id, userId);
    saveEntries(entries.filter((e) => e.id !== id));
    return id;
  },
};
