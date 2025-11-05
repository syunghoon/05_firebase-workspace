import { Routes, Route, Link } from "react-router-dom";
import MainPage from "./pages/MainPage";
import PostListPage from "./pages/post/PostListPage";
import PostDetailPage from "./pages/post/PostDetailPage";
import PostRegistPage from "./pages/post/PostRegistPage";
import PostEditPage from "./pages/post/PostEditPage";

function App() {
  return (
    <>
      <nav>
        <Link to="/">홈</Link> | <Link to="/posts">게시글 목록</Link>
      </nav>
      <Routes>
        <Route path="/" element={<MainPage />}></Route>
        <Route path="/posts" element={<PostListPage />}></Route>
        <Route path="/posts/:id" element={<PostDetailPage />}></Route>
        <Route path="/posts/new" element={<PostRegistPage />}></Route>
        <Route path="/posts/:id/edit" element={<PostEditPage />}></Route>
      </Routes>
    </>
  );
}

export default App;
