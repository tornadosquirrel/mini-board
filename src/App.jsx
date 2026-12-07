import "./App.css";
import { useState, useEffect } from "react";
import * as api from "./api/postsApi.js";
import PostCard from "./components/PostCard.jsx";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function postpost() {
    const newPost = {
      title: title,
      content: content
    };

    try {
      const data = await api.createPost(newPost);
      setPosts(prev => [...prev, data]);
      setTitle("");
      setContent("");
      setError("");
    }
    catch (error) {
      setError(error.message);
    }
  }

  async function editPost(id, prevTitle, prevContent) {
    const edited = {
      title: (title.trim() === "" ? prevTitle : title),
      content: (content.trim() === "" ? prevContent : content)
    };

    try {
      await api.updatePost(id, edited);

      setPosts(prev =>
        prev.map(post =>
          post.id === id ? { id, ...edited } : post
        )
      );
      setTitle("");
      setContent("");
      setError("");
    }
    catch (error) {
      setError(error.message);
    }
  }

  async function deletePost(id) {
    try {
      await api.removePost(id);
      setPosts(prev => prev.filter(post => post.id !== id));
      setError("");
    }
    catch (error) {
      setError(error.message);
    }
  }

  async function loadPosts() {
    try {
      const data = await api.getPosts();
      setPosts(data);
    }
    catch (error) {
      setError(error.message);
    }
  }

  useEffect(() => {
    loadPosts();
  }, [])

  return (
    <main>
      <h1>나의 미니 게시판</h1>

      {posts.length === 0 ? (
        <h2>아직 게시글이 없습니다.</h2>
      ) : (
        <h2>게시글이 {posts.length}개 있습니다.</h2>
      )}

      {posts.length >= 5 && <p>게시글이 너무 많습니다!</p>}

      {posts.map(({ id, title, content }) => (
        <PostCard
          key={id}
          id={id}
          title={title}
          content={content}
          onDelete={deletePost}
          onEdit={editPost}
        />
      ))}

      {error && <p>{error}</p>}

      <input
        type="text"
        name="title"
        id="title-input"
        placeholder="제목"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <textarea
        name="content"
        id="content-input"
        placeholder="내용"
        value={content}
        onChange={e => setContent(e.target.value)}>

      </textarea>

      <button onClick={postpost}>게시글 추가</button>

    </main>
  );
}

export default App;