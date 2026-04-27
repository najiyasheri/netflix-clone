import React, { useEffect, useState, useRef } from "react";
import "./TitleCard.css";
import { useNavigate } from "react-router-dom";
import { useMyList } from "../../context/MyListContext";

function TitleCard({ title, category, className }) {
  const { addToList, removeFromList, myList } = useMyList();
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
        if (res.results) setApiData(res.results);
      })
      .catch((err) => console.error(err));
  }, [category]);


  useEffect(() => {
    const el = cardsRef.current;
     if (!el) return; 
    const handler = (e) => {
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };

    el.addEventListener("wheel", handler, { passive: false });

    return () => {
      el.removeEventListener("wheel", handler);
    };
  }, []);
  return (
    <div className={`title-card ${className || ""}`}>
      <h2>{title || "Popular"}</h2>

      <div className="card-list" ref={cardsRef}>
        {apiData.map((card) => {
          const isAdded = myList.some((item) => item.id === card.id);

          return (
            <div className="card" key={card.id}>
              <img
                src={
                  card.poster_path
                    ? `https://image.tmdb.org/t/p/w500${card.poster_path}`
                    : "/no-image.png"
                }
                alt=""
                onClick={() => navigate(`/player/${card.id}`)}
              />

              <p>{card.title || card.name}</p>

              <button
                className="mylist-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  isAdded
                    ? removeFromList(card.id)
                    : addToList({
                        id: card.id,
                        title: card.title || card.name,
                        poster_path: card.poster_path,
                      });
                }}
              >
                {isAdded ? "✓" : "+"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TitleCard;
