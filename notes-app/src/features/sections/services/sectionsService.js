const SECTIONS_KEY = "mynotes_sections";

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

const getSections = () =>
  JSON.parse(localStorage.getItem(SECTIONS_KEY) || "[]");
const saveSections = (sections) =>
  localStorage.setItem(SECTIONS_KEY, JSON.stringify(sections));

const nameExists = (sections, userId, name, ignoreId = null) =>
  sections.some(
    (s) =>
      s.userId === userId &&
      s.id !== ignoreId &&
      s.name.toLowerCase() === name.trim().toLowerCase(),
  );

export const sectionsService = {
  async getAll(userId) {
    await delay(150);
    return getSections().filter((s) => s.userId === userId);
  },

  async create({ name }, userId) {
    await delay();
    const sections = getSections();

    if (nameExists(sections, userId, name)) {
      throw new Error("Section with this name already exists");
    }

    const section = {
      id: crypto.randomUUID(),
      userId,
      name: name.trim(),
      createdAt: new Date().toISOString(),
    };
    saveSections([...sections, section]);
    return section;
  },

  async update(id, { name }, userId) {
    await delay();
    const sections = getSections();
    const section = sections.find((s) => s.id === id);

    if (!section) throw new Error("Section not found");
    if (section.userId !== userId)
      throw new Error("You cannot edit this section");
    if (nameExists(sections, userId, name, id)) {
      throw new Error("Section with this name already exists");
    }

    const updated = { ...section, name: name.trim() };
    saveSections(sections.map((s) => (s.id === id ? updated : s)));
    return updated;
  },

  async remove(id, userId) {
    await delay();
    const sections = getSections();
    const section = sections.find((s) => s.id === id);

    if (!section) throw new Error("Section not found");
    if (section.userId !== userId)
      throw new Error("You cannot delete this section");

    saveSections(sections.filter((s) => s.id !== id));
    return id;
  },
};
