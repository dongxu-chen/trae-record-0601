import posts from '../data/mockPosts';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchPosts = async () => {
  await delay(500);
  return posts.map(post => ({
    id: post.id,
    title: post.title,
    summary: post.summary,
    publishDate: post.publishDate,
    author: post.author,
    tags: post.tags,
    readTime: post.readTime
  }));
};

export const fetchPostById = async (id) => {
  await delay(300);
  const post = posts.find(p => p.id === parseInt(id));
  if (!post) {
    throw new Error('文章不存在');
  }
  return post;
};

export const searchPosts = async (keyword) => {
  await delay(200);
  const lowerKeyword = keyword.toLowerCase();
  return posts.filter(post => 
    post.title.toLowerCase().includes(lowerKeyword) ||
    post.summary.toLowerCase().includes(lowerKeyword) ||
    post.tags.some(tag => tag.toLowerCase().includes(lowerKeyword))
  ).map(post => ({
    id: post.id,
    title: post.title,
    summary: post.summary,
    publishDate: post.publishDate,
    author: post.author,
    tags: post.tags,
    readTime: post.readTime
  }));
};
