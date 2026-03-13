const { randomUUID } = require('node:crypto');

let blogPosts = [];

function listPosts() {
  return blogPosts;
}

function getPostById(id) {
  return blogPosts.find((post) => post.id === id);
}

function createPost({ title, content, author }) {
  const timestamp = new Date().toISOString();
  const post = {
    id: randomUUID(),
    title: title.trim(),
    content: content.trim(),
    author: author?.trim() || 'Anonymous',
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  blogPosts.push(post);
  return post;
}

function updatePost(id, updates) {
  const post = getPostById(id);

  if (!post) {
    return null;
  }

  if (typeof updates.title === 'string') {
    post.title = updates.title.trim();
  }

  if (typeof updates.content === 'string') {
    post.content = updates.content.trim();
  }

  if (typeof updates.author === 'string') {
    post.author = updates.author.trim();
  }

  post.updatedAt = new Date().toISOString();

  return post;
}

function deletePost(id) {
  const index = blogPosts.findIndex((post) => post.id === id);

  if (index === -1) {
    return null;
  }

  const [removedPost] = blogPosts.splice(index, 1);
  return removedPost;
}

function resetPosts(nextPosts = []) {
  blogPosts = nextPosts;
}

module.exports = {
  listPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  resetPosts,
};
