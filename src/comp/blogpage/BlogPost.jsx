import Comments from "./Comments";

function BlogPost({ title, content, author, date, email }) {
  return (
    <div className="postarea">
      <h2>{title}</h2>
      <p>{content}</p>
      <p className="author">
        <b>Author: </b> {author}
      </p>
      <p className="email">
        <b>Email: </b> {email}
      </p>
      <p className="date">
        <b>Date: </b> {date}
      </p>
    </div>
  );
}

export default BlogPost;
