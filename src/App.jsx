// import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "./assets/vite.svg";
// import heroImg from "./assets/hero.png";
import "./App.css";
import Header from "./comp/structure/Header";
import BlogPost from "./comp/blogpage/BlogPost";
import Footer from "./comp/structure/Footer";
import { BrowserRouter, Routes, Route } from "react-router";
import BlogPostsPage from "./comp/pages/BlogPostsPage";
import ContactPage from "./comp/pages/ContactPage";
import IndividualPostPage from "./comp/pages/IndividualPostPage";
import { UseTheme } from "./comp/context/ThemeContext";

function App() {
  // const [count, setCount] = useState(0);
  const { theme } = UseTheme();

  return (
    <div className={`app-${theme}`}>
      <Header />
      <Routes>
        <Route path="/" element={<BlogPostsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/posts/:postId" element={<IndividualPostPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
