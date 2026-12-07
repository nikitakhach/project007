const USERS_KEY = "mynotes_users";

const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

const getUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
const saveUsers = (users) =>
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

const toPublicUser = ({ password, ...user }) => user;

export const authService = {
  async register({ name, email, password }) {
    await delay();
    const users = getUsers();

    if (users.some((u) => u.email === email)) {
      throw new Error("User with this email already exists");
    }

    const newUser = { id: crypto.randomUUID(), name, email, password };
    saveUsers([...users, newUser]);
    return toPublicUser(newUser);
  },

  async login({ email, password }) {
    await delay();
    const user = getUsers().find(
      (u) => u.email === email && u.password === password,
    );

    if (!user) {
      throw new Error("Invalid email or password");
    }
    return toPublicUser(user);
  },
};
