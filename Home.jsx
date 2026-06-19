import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const videos = [
  {
    id: 1,
    title: "React Crash Course",
    channel: "Code Academy",
    thumbnail: "https://img.youtube.com/vi/dGcsHMXbSOA/0.jpg",
  },
  {
    id: 2,
    title: "JavaScript Tips",
    channel: "Dev World",
    thumbnail: "https://img.youtube.com/vi/hdI2bqOjy3c/0.jpg",
  },
  {
    id: 3,
    title: "CSS Magic Tricks",
    channel: "Design Pro",
    thumbnail: "https://img.youtube.com/vi/1Rs2ND1ryYc/0.jpg",
  },
];

export default function Home() {
    
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);
const history = JSON.parse(localStorage.getItem("history") || "[]");
  const filtered = videos.filter(v =>
    v.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{
      background: dark ? "#111" : "#fff",
      color: dark ? "#fff" : "#000",
      minHeight: "100vh"
    }}>
      
      <Navbar
        search={search}
        setSearch={setSearch}
        dark={dark}
        setDark={setDark}
      />

      <div style={{ display: "flex" }}>
        <Sidebar dark={dark} />

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          padding: "20px",
          width: "100%"
        }}>
          
          {filtered.map(video => (
            <Link key={video.id} to={`/video/${video.id}`} style={{ textDecoration: "none", color: "inherit" }}>
              <img src={video.thumbnail} width="100%" />
              <h4>{video.title}</h4>
              <p>{video.channel}</p>
            </Link>
          ))}


<h3 style={{ marginTop: "30px" }}>Watch History</h3>

{history.length === 0 ? (
  <p>No videos watched yet</p>
) : (
  history.map((v) => (
    <p key={v.id}>▶ {v.title}</p>
  ))
)}


        </div>
      </div>
    </div>
  );
}