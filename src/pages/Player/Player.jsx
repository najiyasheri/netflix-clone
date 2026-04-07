import React, { useState, useEffect } from "react";
import "./Player.css";
import back_arrow_icon from "../../assets/back_arrow_icon.png";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Player() {
  const { id } = useParams();
  const navigate = useNavigate();
const [apiData, setApiData] = useState(null);
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwOTE5MDQ0YWIxZTM3ODBmNjZhMGMxYWM0NzVjYzk2YyIsIm5iZiI6MTc3NTE2MjUxOC45MjIsInN1YiI6IjY5Y2VkNDk2NjdiMzc2NzQ4ZDRkMWYyMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.FbRsR3tWHBXxvrcUMSNTFFXgfS0T1KzPJWBa6SX2-ic",
    },
  };
  useEffect(() => {
    setApiData(null);
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
      options,
    )
      .then((res) => res.json())
      .then((res) => {
        console.log("FULL DATA:", res); // 🔥

        const trailer =
          res.results?.find(
            (vid) => vid.type === "Trailer" && vid.site === "YouTube",
          ) || res.results?.find((vid) => vid.site === "YouTube");

        if (trailer) {
          setApiData(trailer);
        } else {
          console.log("No YouTube trailer found");
        }
      })
      .catch((err) => console.error(err));
  }, [id]);

return (
  <div className="player">
    <img
      src={back_arrow_icon}
      alt="back"
      className="back-btn"
      onClick={() => navigate(-1)}
    />

    {apiData ? (
      <>
        <iframe
          width="90%"
          height="90%"
          src={`https://www.youtube.com/embed/${apiData.key}`}
          title="trailer"
          frameBorder="0"
          allowFullScreen
        ></iframe>

        <div className="player-info">
          <p>{new Date(apiData.published_at.slice(0, 10)).toDateString()}</p>
          <p>{apiData.name}</p>
          <p>{apiData.type}</p>
        </div>
      </>
    ) : (
      <p style={{ color: "white", textAlign: "center" }}>
        No trailer available
      </p>
    )}
  </div>
);
}

export default Player;
