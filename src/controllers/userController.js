const userService = require('../services/userService');

// Create
exports.createUser = async (req, res) => {
  try {
    const result = await userService.createUser(req.body);
    res.status(201).json({ message: 'User created', result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all
exports.getUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get one
exports.getUser = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update
exports.updateUser = async (req, res) => {
  try {
    const result = await userService.updateUser(req.params.id, req.body);
    res.json({ message: 'User updated', result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete
exports.deleteUser = async (req, res) => {
  try {
    const result = await userService.deleteUser(req.params.id);
    res.json({ message: 'User deleted', result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};