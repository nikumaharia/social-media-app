import { useParams } from "react-router-dom";
import axios from "axios";
import { useState , useEffect } from "react";
export default function Profile() {
  const { id } = useParams(); // URL se id nikalta hai
  const [user , setUser] = useState(null);
  const [posts,setPosts] = useState([]);

  useEffect(() => {
    async function getProfile() {
        try {
        const res = await axios.get(`http://localhost:5001/user/profile/${id}`);
        setUser(res.data.user);
        setPosts(res.data.posts);
        } catch (e) {
        alert("Failed to load Profile");
        console.log(e);
        }
  }

  getProfile();
}, [id]);


  return (
    <div>
      <h2>Profile Page</h2>
      
      {!user ? (
    <p>....Loading</p>
    ) : (
    <div>
        <h3>{user.username}</h3>
        <p>{user.name}</p>
        <p>{user.bio || "No bio yet"}</p>
        <p>Followers: {user.followersCount}</p>
        <p>Following: {user.followingCount}</p>
    </div>
    )}

      <hr/>

      <h3>Posts</h3>
      {posts.length === 0?
      (<p>No post yet</p>
      ):(
        posts.map((p) => (
          <div key={p._id} style={{ border: "1px solid gray", margin: 10, padding: 10 }}>
            <img src={p.img} alt="post" width="200" />
            <p>{p.caption}</p>
          </div>
        ))
      )}
    </div>
  );
}
