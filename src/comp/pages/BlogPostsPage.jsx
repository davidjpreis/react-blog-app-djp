import BlogPost from "../blogpage/BlogPost";
import CommentForm from "../CommentForm";
import { Link } from "react-router";
import axios from "axios";
import { useState, useEffect, use } from "react";

// ];

function BlogPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   fetch("https://jsonplaceholder.typicode.com/users")
  //     .then((response) => response.json())
  //     .then((json) => console.log(json));
  // }, []);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        setPosts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching posts:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <img
          src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExbnAxdjM1MjltOHpzaGUyNTN4YXdjbG9zOTFmbG0wbWZmOXkzOXFqMiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7bu8sRnYpTOG1p8k/giphy.gif"
          alt="Description of the animation"
        ></img>
        <p style={{ fontSize: "3em" }}>Loading posts...</p>
      </div>
    );
  }

  return (
    <div className="list-of-blogs">
      <h1>Blog Posts</h1>
      {posts.map((post) => (
        <div key={post.id} className="blog-post-summary">
          <h2>{post.title}</h2>
          <p>By User #{post.userId}</p>

          <Link to={`/posts/${post.id}`} className="read-more-link">
            View Full Post
          </Link>
        </div>
      ))}
    </div>
  );
}

export default BlogPostsPage;
