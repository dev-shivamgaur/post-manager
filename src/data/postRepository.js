const fs = require('fs').promises;
const path = require('path');

const DATA_FILE_PATH = path.join(__dirname, '..', '..', 'data', 'posts.json');

async function readFile() {
  try {
    const data = await fs.readFile(DATA_FILE_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    if (err.code === 'ENOENT') {
      return [];
    }
    throw err;
  }
}

async function writeFile(posts) {
  const json = JSON.stringify(posts, null, 2);
  await fs.writeFile(DATA_FILE_PATH, json, 'utf-8');
}

exports.getAll = async () => {
  return await readFile();
};

exports.getById = async (id) => {
  const posts = await readFile();
  return posts.find((p) => p.id === id) || null;
};

exports.create = async ({ title, content }) => {
  const posts = await readFile();
  const maxId = posts.length > 0 ? Math.max(...posts.map((p) => p.id)) : 0;
  const newPost = {
    id: maxId + 1,
    title,
    content,
  };

  posts.push(newPost);
  await writeFile(posts);
  return newPost;
};

exports.update = async (id, { title, content }) => {
  const posts = await readFile();
  const index = posts.findIndex((p) => p.id === id);

  if (index === -1) {
    return null;
  }

  const updatedPost = { ...posts[index], title, content };
  posts[index] = updatedPost;

  await writeFile(posts);
  return updatedPost;
};

exports.remove = async (id) => {
  const posts = await readFile();
  const index = posts.findIndex((p) => p.id === id);

  if (index === -1) {
    return false;
  }

  posts.splice(index, 1);
  await writeFile(posts);
  return true;
};

