import { useParams } from "react-router-dom";

function PostEditPage() {
  const { id } = useParams();

  return <div>PostEditPage</div>;
}

export default PostEditPage;
