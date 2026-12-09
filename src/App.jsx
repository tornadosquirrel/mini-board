import "./App.css";
import { useState, useEffect } from "react";
import * as api from "./api/postsApi.js";
import PostCard from "./components/PostCard.jsx";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [loadErr, setLoadErr] = useState(false);

  async function postpost() {
    const newPost = {
      title: title,
      content: content
    };

    setSubmitting(true);

    try {
      if (!title.trim()) {
        setError("제목을 작성해 주세요.");
        setSubmitting(false);
        return;
      }
      else {
        setError("");
      }

      const data = await api.createPost(newPost);
      setPosts(prev => [...prev, data]);
      setTitle("");
      setContent("");
    }
    catch (error) {
      setError(error.message);
    }
    finally {
      setSubmitting(false);
    }
  }

  async function editPost(id, prevTitle, prevContent) {
    const edited = {
      title: (title.trim() === "" ? prevTitle : title),
      content: (content.trim() === "" ? prevContent : content)
    };
    setSubmitting(true);
    setError("");

    try {
      await api.updatePost(id, edited);

      setPosts(prev =>
        prev.map(post =>
          post.id === id ? { id, ...edited } : post
        )
      );
      setTitle("");
      setContent("");
    }
    catch (error) {
      setError(error.message);
    }
    finally {
      setSubmitting(false);
    }
  }

  async function deletePost(id) {
    setSubmitting(true);
    setError("");

    try {
      await api.removePost(id);
      setPosts(prev => prev.filter(post => post.id !== id));
    }
    catch (error) {
      setError(error.message);
    }
    finally {
      setSubmitting(false);
    }
  }

  async function loadPosts() {
    setLoading(true);

    try {
      const data = await api.getPosts();
      setPosts(data);
    }
    catch (error) {
      setError(error.message);
    }
    finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPosts();
  }, [])

  return (
    <main>
      <h1>나의 미니 게시판</h1>

      {loading ? (
        <h2>로딩 중</h2>
      ) : error === "Failed to fetch" ? (
        <h2>오류가 발생했습니다.</h2>
      ) : posts.length === 0 ? (
        <h2>아직 게시글이 없습니다.</h2>
      ) : (
        <h2>게시글이 {posts.length}개 있습니다.</h2>
      )}

      {posts.map(({ id, title, content }) => (
        <PostCard
          key={id}
          id={id}
          title={title}
          content={content}
          onDelete={deletePost}
          onEdit={editPost}
          submitting={submitting}
        />
      ))}

      {error && <p>{error}</p>}
      {submitting && <p>로딩중</p>}

      <input
        type="text"
        name="title"
        id="title-input"
        placeholder="제목"
        value={title}
        onChange={e => setTitle(e.target.value)}
        disabled={loading || submitting}
      />
      <textarea
        name="content"
        id="content-input"
        placeholder="내용"
        value={content}
        onChange={e => setContent(e.target.value)}
        disabled={loading || submitting}>
      </textarea>

      <button disabled={loading || submitting} onClick={postpost}>게시글 추가</button>

    </main>
  );
}

export default App;