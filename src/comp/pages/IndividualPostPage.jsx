import { useParams } from "react-router";
import BlogPost from "../blogpage/BlogPost";
import CommentForm from "../CommentForm";
import BlogPostsPage from "./BlogPostsPage";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

function IndividualPostPage() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    const getFullPostData = async () => {
      try {
        setLoading(true);
        const postResponse = await axios.get(
          `https://jsonplaceholder.typicode.com/posts/${postId}`,
        );
        setPost(postResponse.data);

        const userResponse = await axios.get(
          `https://jsonplaceholder.typicode.com/users/${postResponse.data.userId}`,
        );
        setUser(userResponse.data);

        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    getFullPostData();
  }, [postId]);

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
      .then((response) => setComments(response.data))
      .catch((err) => console.error("Error fetching comments:", err));
  }, [postId]);

  const addComment = (newC) => {
    setComments([...comments, newC]);
  };

  if (loading) {
    return (
      <div className="loading">
        <img
          src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExbnAxdjM1MjltOHpzaGUyNTN4YXdjbG9zOTFmbG0wbWZmOXkzOXFqMiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7bu8sRnYpTOG1p8k/giphy.gif"
          alt="Description of the animation"
        ></img>
        <p style={{ fontSize: "3em" }}>Loading post...</p>
      </div>
    );
  }

  if (!post) {
    return <p>Post not found.</p>;
  }

  return (
    <div className="blog-container">
      <BlogPost
        title={post.title}
        content={post.body}
        author={user ? user.name : "Unknown"}
        date="2026-03-31"
        email={user ? user.email : "Unknown"}
      />
      <CommentForm
        postId={postId}
        onCommentSubmit={addComment}
        comments={comments}
      />
    </div>
  );
}

export default IndividualPostPage;
