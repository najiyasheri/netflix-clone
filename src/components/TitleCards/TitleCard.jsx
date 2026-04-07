import React, { useEffect, useState, useRef } from "react";
import "./TitleCard.css";
import { useNavigate } from "react-router-dom";

function TitleCard({ title, category, className }) {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef(null);
 const navigate = useNavigate();
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwOTE5MDQ0YWIxZTM3ODBmNjZhMGMxYWM0NzVjYzk2YyIsIm5iZiI6MTc3NTE2MjUxOC45MjIsInN1YiI6IjY5Y2VkNDk2NjdiMzc2NzQ4ZDRkMWYyMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.FbRsR3tWHBXxvrcUMSNTFFXgfS0T1KzPJWBa6SX2-ic",
    },
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${category || "now_playing"}`,
      options,
    )
      .then((res) => res.json())
      .then((res) => {
        console.log(res); // 🔥 check this
        if (res.results) setApiData(res.results);
      })
      .catch((err) => console.error(err));
  }, [category]);

  const handleWheel = (event) => {
    event.preventDefault();

    cardsRef.current.scrollBy({
      left: event.deltaY,
      behavior: "smooth",
    });
  };

  return (
    <div className={`title-card ${className || ""}`}>
      <h2>{title || "Popular"}</h2>

      <div className="card-list" ref={cardsRef} onWheel={handleWheel}>
        {apiData.map((card) => (
          <div
            className="card"
            key={card.id}
            onClick={() => navigate(`/player/${card.id}`)}
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${card.poster_path}`}
              alt=""
            />
            <p>{card.title || card.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TitleCard;
