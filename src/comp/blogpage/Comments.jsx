import TestForm from "./TestForm";

function Comments() {
  return (
    <div className="comments">
      <h3>Comments</h3>
      <form className="form">
        <input
          type="text"
          placeholder="Add a comment"
          className="comment-box"
          required
        />
        <br></br>
        <button type="submit" className="submit">
          <b>Submit</b>
        </button>
      </form>
      <h4>Existing Comments:</h4>
      <ul className="comment-list">
        <li>Comment 1</li>
        <li>Comment 2</li>
        <li>Comment 3</li>
      </ul>
    </div>
  );
}

export default Comments;
