const postRepository = require('../data/postRepository');

exports.getAllPosts = async (req, res, next) => {
  try {
    const posts = await postRepository.getAll();
    res.json(posts);
  } catch (err) {
    next(err);
  }
};

exports.getPostById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: 'Invalid post id' });
    }

    const post = await postRepository.getById(id);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json(post);
  } catch (err) {
    next(err);
  }
};

exports.createPost = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const newPost = await postRepository.create({ title, content });
    res.status(201).json(newPost);
  } catch (err) {
    next(err);
  }
};

exports.updatePost = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { title, content } = req.body;

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: 'Invalid post id' });
    }

    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const updatedPost = await postRepository.update(id, { title, content });

    if (!updatedPost) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json(updatedPost);
  } catch (err) {
    next(err);
  }
};

exports.deletePost = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: 'Invalid post id' });
    }

    const deleted = await postRepository.remove(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

