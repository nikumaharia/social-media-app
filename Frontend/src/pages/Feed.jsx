import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [commentText, setCommentText] = useState({});
    const navigate = useNavigate();
  
    async function getFeed() {
      try {
        const res = await axios.get("http://localhost:5001/post/feed");
        setPosts(res.data.posts);
      } catch (e) {
        alert("Failed to load feed");
        console.log(e);
      }
    }

    useEffect(() => {getFeed();
  }, []);

  function handleLogout(){
    localStorage.removeItem("token");
    alert("Logged Out");
    navigate("/");
  }
  async function handleLike(postId) {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.put(
      `http://localhost:5001/post/like/${postId}`,
      {},
      { headers: { authorization: token } }
    );

    alert(res.data.message);
    getFeed();
  } catch (e) {
    alert("Like failed");
    console.log(e);
  }
}
async function handleDelete(postId) {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.delete(
      `http://localhost:5001/post/delete/${postId}`,
      { headers: { authorization: token } }
    );

    alert(res.data.message);
    getFeed();
  } catch (e) {
    alert("Delete failed");
    console.log(e);
  }
}
async function handleComment(postId) {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.post(
      `http://localhost:5001/post/comment/${postId}`,
      { text: commentText[postId] },
      { headers: { authorization: token } }
    );

    alert(res.data.message);
    setCommentText({ ...commentText, [postId]: "" });
    getFeed();
  } catch (e) {
    alert("Comment failed");
    console.log(e);
  }
}


  return (
    <div>
      <h2>Feed Page</h2>

      {posts.length === 0 ? (
        <p>No posts available</p>
      ) : (
        posts.map((p) => (
          <div
            key={p._id}
            style={{ border: "1px solid gray", margin: 10, padding: 10 }}
          >
            <h4>
              {p.userId?.username} ({p.userId?.firstName} {p.userId?.lastName})
            </h4>

            <img src={p.img} alt="post" width="250" />
            <p>{p.caption}</p>

            <p>Likes: {p.likes?.length || 0}</p>

            <input
                type="text"
                placeholder="Write a comment..."
                value={commentText[p._id] || ""}
                onChange={(e) =>
                    setCommentText({ ...commentText, [p._id]: e.target.value })
                }
            />
            <button onClick={() => handleComment(p._id)}>Comment</button>
            <button onClick={() => handleLike(p._id)}>Like / Unlike</button>
            <button onClick={() => handleDelete(p._id)}>Delete</button>

          </div>
        ))
      )}
      <button onClick = {handleLogout}>Logout</button>
    </div>
  );
}
