const users = require('../data/users');

const list = (req, res) => {
  res.status(200).json({ data: users });
};

const findById = (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
  res.status(200).json({ data: user });
};

const create = (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Campos obrigatórios: name e email' });
  }
  const newUser = {
    id: users.length + 1,
    name,
    email
  };
  users.push(newUser);
  res.status(201).json({ data: newUser });
};

const update = (req, res) => {
  const { name, email } = req.body;
  const index = users.findIndex(u => u.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Usuário não encontrado' });
  if ((name !== undefined && !name) || (email !== undefined && !email)) {
    return res.status(400).json({ error: 'Campos obrigatórios: name e email' });
  }
  users[index] = { ...users[index], ...(name !== undefined && { name }), ...(email !== undefined && { email }), id: users[index].id };
  res.status(200).json({ data: users[index] });
};

const remove = (req, res) => {
  const index = users.findIndex(u => u.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Usuário não encontrado' });
  users.splice(index, 1);
  res.status(204).send();
};

module.exports = {
  list,
  findById,
  create,
  update,
  remove
};
