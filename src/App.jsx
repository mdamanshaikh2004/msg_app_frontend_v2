import { useEffect, useState } from "react";
import axios from "axios";

// ✅ Backend API from Vite env
const API = import.meta.env.VITE_API_URL;

function App() {
  const [posts, setPosts] = useState([]);
  const [username, setUsername] = useState("");
  const [content, setContent] = useState("");

  // 🔥 GET all posts
  const fetchPosts = async () => {
    try {
      const res = await axios.get(`${API}/posts`);
      console.log("API RESPONSE:", res.data);

      // ensure array
      setPosts(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log("Fetch error:", err);
      setPosts([]);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // ➕ CREATE post
  const addPost = async () => {
    if (!username || !content) return;

    try {
      await axios.post(`${API}/posts`, {
        username,
        content,
      });

      setUsername("");
      setContent("");
      fetchPosts();
    } catch (err) {
      console.log("Create error:", err);
    }
  };

  // ❌ DELETE post
  const deletePost = async (id) => {
    try {
      await axios.delete(`${API}/posts/${id}`);
      fetchPosts();
    } catch (err) {
      console.log("Delete error:", err);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>📝 Quora Posts App</h1>

      {/* INPUT SECTION */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ marginRight: "10px" }}
        />

        <input
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{ marginRight: "10px" }}
        />

        <button onClick={addPost}>Add Post</button>
      </div>

      {/* POSTS LIST */}
      {Array.isArray(posts) &&
        posts.map((post) => (
          <div
            key={post._id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px",
            }}
          >
            <h3>{post.username}</h3>
            <p>{post.content}</p>

            <button onClick={() => deletePost(post._id)}>
              Delete
            </button>
          </div>
        ))}
    </div>
  );
}

export default App;