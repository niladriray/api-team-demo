const { v4: uuidv4 } = require('uuid');

const users = new Map();

function createUser({ name, email }) {
  const now = new Date().toISOString();
  const user = {
    id: uuidv4(),
    name,
    email,
    createdAt: now,
    updatedAt: now,
  };
  users.set(user.id, user);
  return user;
}

function getAllUsers() {
  return Array.from(users.values());
}

function getUserById(id) {
  return users.get(id) || null;
}

function updateUser(id, { name, email }) {
  const user = users.get(id);
  if (!user) return null;

  if (name !== undefined) user.name = name;
  if (email !== undefined) user.email = email;
  user.updatedAt = new Date().toISOString();

  users.set(id, user);
  return user;
}

function deleteUser(id) {
  return users.delete(id);
}

function clear() {
  users.clear();
}

module.exports = { createUser, getAllUsers, getUserById, updateUser, deleteUser, clear };
