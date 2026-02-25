const express = require('express');
const postsRouter = require('./routes/posts');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/posts', postsRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Post Manager API running on http://localhost:${PORT}`);
});

