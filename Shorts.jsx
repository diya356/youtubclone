export default function Shorts() {
  const shorts = [
    "Short 1",
    "Short 2",
    "Short 3"
  ];

  return (
    <div className="shorts">

      {shorts.map((s, i) => (
        <div key={i} className="shortCard">
          🎬 {s}
        </div>
      ))}

    </div>
  );
}