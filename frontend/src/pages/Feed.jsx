import React, { useState, useEffect } from "react";
import axios from "axios";

export const Feed = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/posts").then((res) => {
      setPosts(res.data.posts);
    });
  }, []);

  return <section className="feed-section">
    {
        posts.length > 0 ? posts.map((post)=>(
            <div className="post" key={post._id}>
                <img src={post.image} alt={post.caption} />
                <p>{post.caption}</p>
            </div>
        )) : <div>No posts available</div>
    }
  </section>;
};
