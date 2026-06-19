import { FaHome, FaHistory, FaFire, FaYoutube } from "react-icons/fa";
import { FaBook, FaBookAtlas, FaBookSkull } from "react-icons/fa6";

export default function Sidebar() {
  return (
    <div className="sidebar">

      <div className="item"><FaHome /> Home</div>
      <div className="item"><FaFire /> Shorts</div>
      <div className="item"><FaYoutube /> Subscriptions</div>
      <div className="item"><FaBook /> Library</div>
      <div className="item"><FaHistory /> History</div>

    </div>
  );
}