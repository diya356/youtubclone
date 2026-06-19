import { useState } from "react";
import { useParams } from "react-router-dom";

export default function VideoPage() {
  const { id } = useParams();

  const [playing, setPlaying] = useState(false);
  const [likes, setLikes] = useState(0);
  const [subscribed, setSubscribed] = useState(false);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const video = {
    title: "React Tutorial",
    channel: "Code Academy"
  };

  return (
    <div className="videoPage">

      {/* VIDEO PLAYER */}
      <div className="playerBox">
        <div className="fakeVideo">
          {playing ? "▶ Playing..." : "⏸ Paused"}
        </div>

        <div className="controls">

          <button onClick={() => setPlaying(!playing)}>
            {playing ? "Pause" : "Play"}
          </button>

          <button onClick={() => setLikes(likes + 1)}>
            👍 Like {likes}
          </button>

          <button onClick={() => setLikes(likes - 1)}>
            👎 Dislike
          </button>

          <button onClick={() => setSubscribed(!subscribed)}>
            {subscribed ? "Subscribed" : "Subscribe"}
          </button>

        </div>

        <h2>{video.title}</h2>
        <p>{video.channel}</p>
      </div>

      {/* COMMENTS */}
      <div className="comments">

        <h3>Comments</h3>

        <input
          placeholder="Add comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={() => {
          setComments([...comments, text]);
          setText("");
        }}>
          Post
        </button>

        {comments.map((c, i) => (
          <p key={i}>💬 {c}</p>
        ))}

      </div>

    </div>
  );
}