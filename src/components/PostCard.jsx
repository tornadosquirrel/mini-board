function PostCard({ id, title, content, onDelete, onEdit, submitting }) {
  return (
    <article>
      <h2>{title}</h2>
      <p>{content}</p>
      <p>id : {id}</p>
      <button disabled={submitting} onClick={() => onDelete(id)}>삭제</button>
      <button disabled={submitting} onClick={() => onEdit(id, title, content)}>글 수정</button>
    </article>
  );
}

export default PostCard;