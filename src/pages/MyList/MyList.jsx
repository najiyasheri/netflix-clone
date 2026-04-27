import React from "react";
import { useMyList } from "../../context/MyListContext";
import { useNavigate } from "react-router-dom";
import "./MyList.css";

const MyList = () => {
  const { myList, removeFromList } = useMyList();
  const navigate = useNavigate();

  return (
    <div className="mylist">
      <h2>My List</h2>

      {myList.length === 0 ? (
        <p>No items added</p>
      ) : (
        <div className="mylist-grid">
          {myList.map((movie) => (
            <div className="card" key={movie.id}>
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : "/no-image.png"
                }
                alt=""
                onClick={() => navigate(`/player/${movie.id}`)}
              />

              <p>{movie.title}</p>

              <button
                className="remove-btn"
                onClick={() => removeFromList(movie.id)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyList;
