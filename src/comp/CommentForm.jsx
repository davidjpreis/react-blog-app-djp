import { useState } from "react";
import axios from "axios";

function CommentForm({ postId, onCommentSubmit, comments }) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  function submission(e) {
    e.preventDefault();

    if (!name || !comment) {
      alert("Please enter both a name and a comment.");
      return;
    }

    axios
      .post(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, {
        name: name,
        body: comment,
      })
      .then((response) => {
        onCommentSubmit(response.data);
        setName("");
        setComment("");
      })
      .catch((err) => console.error("Error posting:", err));
  }

  return (
    <div>
      <form className="comment-form" onSubmit={submission}>
        <input
          type="text"
          placeholder="Name"
          className="name-box"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br></br>
        <textarea
          placeholder="Add a comment"
          className="comment-box"
          rows="4"
          cols="50"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        ></textarea>
        <br></br>
        <button type="submit" className="submit">
          <b>Submit</b>
        </button>
      </form>
      <h3>Comments</h3>
      <div className="comment-list">
        {comments.length === 0 ? (
          <p>No comments yet. Be the first to comment!</p>
        ) : (
          comments.map((comm, index) => (
            <div key={comm.id || index} className="cmnts">
              <strong>{comm.name}</strong>: {comm.body}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
export default CommentForm;
