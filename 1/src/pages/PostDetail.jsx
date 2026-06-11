import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Spinner from '../components/Spinner';
import { fetchPostById } from '../services/api';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadPost();
  }, [id]);

  const loadPost = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPostById(id);
      setPost(data);
    } catch (err) {
      setError(err.message || '加载文章失败');
    } finally {
      setLoading(false);
    }
  };

  const renderContent = (content) => {
    const lines = content.split('\n');
    const blocks = [];
    let currentBlock = { type: null, content: [] };
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      if (line.startsWith('# ')) {
        if (currentBlock.type) blocks.push(currentBlock);
        blocks.push({ type: 'h1', content: line.slice(2) });
        currentBlock = { type: null, content: [] };
      } else if (line.startsWith('## ')) {
        if (currentBlock.type) blocks.push(currentBlock);
        blocks.push({ type: 'h2', content: line.slice(3) });
        currentBlock = { type: null, content: [] };
      } else if (line.startsWith('### ')) {
        if (currentBlock.type) blocks.push(currentBlock);
        blocks.push({ type: 'h3', content: line.slice(4) });
        currentBlock = { type: null, content: [] };
      } else if (line.startsWith('```')) {
        if (currentBlock.type) blocks.push(currentBlock);
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].startsWith('```')) {
          codeLines.push(lines[i]);
          i++;
        }
        blocks.push({ type: 'code', content: codeLines.join('\n') });
        currentBlock = { type: null, content: [] };
      } else if (line.startsWith('- ') || line.match(/^\d+\. /)) {
        if (currentBlock.type !== 'list') {
          if (currentBlock.type) blocks.push(currentBlock);
          currentBlock = { type: 'list', content: [] };
        }
        const isOrdered = line.match(/^\d+\. /);
        const text = isOrdered ? line.replace(/^\d+\. /, '') : line.slice(2);
        currentBlock.content.push({ ordered: !!isOrdered, text });
      } else if (line.trim() === '') {
        if (currentBlock.type) {
          blocks.push(currentBlock);
          currentBlock = { type: null, content: [] };
        }
      } else {
        if (currentBlock.type !== 'p') {
          if (currentBlock.type) blocks.push(currentBlock);
          currentBlock = { type: 'p', content: [] };
        }
        currentBlock.content.push(line);
      }
      i++;
    }
    if (currentBlock.type) blocks.push(currentBlock);

    return blocks.map((block, idx) => {
      switch (block.type) {
        case 'h1':
          return (
            <h1 key={idx} className="text-3xl font-bold text-gray-900 mt-8 mb-4">
              {block.content}
            </h1>
          );
        case 'h2':
          return (
            <h2 key={idx} className="text-2xl font-bold text-gray-900 mt-8 mb-4 pb-2 border-b border-gray-200">
              {block.content}
            </h2>
          );
        case 'h3':
          return (
            <h3 key={idx} className="text-xl font-semibold text-gray-900 mt-6 mb-3">
              {block.content}
            </h3>
          );
        case 'p':
          return (
            <p key={idx} className="text-gray-700 leading-relaxed mb-4 text-base">
              {block.content.join(' ')}
            </p>
          );
        case 'code':
          return (
            <pre key={idx} className="bg-gray-900 text-gray-100 rounded-xl p-5 mb-6 overflow-x-auto text-sm shadow-inner">
              <code className="font-mono">{block.content}</code>
            </pre>
          );
        case 'list': {
          const items = block.content.map((item, j) => (
            <li key={j} className="text-gray-700 mb-2 pl-1 leading-relaxed">
              {item.text}
            </li>
          ));
          const firstOrdered = block.content.find(x => x.ordered);
          return firstOrdered ? (
            <ol key={idx} className="list-decimal pl-8 mb-4 space-y-1">{items}</ol>
          ) : (
            <ul key={idx} className="list-disc pl-8 mb-4 space-y-1">{items}</ul>
          );
        }
        default:
          return null;
      }
    });
  };

  if (loading) {
    return (
      <div className="py-20">
        <Spinner size="lg" />
        <p className="text-center text-gray-500 mt-4">加载文章中...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
          <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">出错了</h2>
        <p className="text-gray-600 mb-6">{error}</p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          返回首页
        </button>
      </div>
    );
  }

  return (
    <article className="py-12">
      <button
        onClick={() => navigate('/')}
        className="flex items-center text-gray-600 hover:text-primary-600 mb-8 transition-colors group"
      >
        <svg className="w-5 h-5 mr-2 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        返回文章列表
      </button>

      <header className="mb-10">
        <div className="flex flex-wrap gap-2 mb-5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-700"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-6 pb-8 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-lg font-semibold shadow-md">
              {post.author.charAt(0)}
            </div>
            <div>
              <div className="font-semibold text-gray-900">{post.author}</div>
              <div className="text-sm text-gray-500">作者</div>
            </div>
          </div>
          
          <div className="flex items-center text-gray-600">
            <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-sm">
              <span className="font-medium">{post.publishDate}</span> 发布
            </span>
          </div>
          
          <div className="flex items-center text-gray-600">
            <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm">
              约 <span className="font-medium">{post.readTime}</span> 分钟阅读
            </span>
          </div>
        </div>
      </header>

      <div className="prose prose-lg max-w-none">
        {renderContent(post.content)}
      </div>

      <footer className="mt-16 pt-8 border-t border-gray-200">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xl font-semibold shadow-md">
              {post.author.charAt(0)}
            </div>
            <div>
              <div className="font-bold text-gray-900 text-lg">{post.author}</div>
              <div className="text-sm text-gray-500">专注前端技术，热爱分享</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              点赞
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              分享
            </button>
          </div>
        </div>
      </footer>

      <div className="mt-10 text-center">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          查看更多文章
        </Link>
      </div>
    </article>
  );
};

export default PostDetail;
