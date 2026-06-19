import Notifications from "./pages/Notifications";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import VideoPage from "./pages/VideoPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/video/:id" element={<VideoPage />} />
      <Route path="/notifications" element={<Notifications />} />
      </Routes>
    </BrowserRouter>
  );
}