import { createContext, useContext, useState, useEffect } from "react";

const MyListContext = createContext();

export const MyListProvider = ({ children }) => {
 const [myList, setMyList] = useState(() => {
   const stored = localStorage.getItem("myList");
   return stored ? JSON.parse(stored) : [];
 });



  useEffect(() => {
    console.log("Saving:", myList);
    localStorage.setItem("myList", JSON.stringify(myList));
  }, [myList]);

  const addToList = (movie) => {
    setMyList((prev) => {
      if (prev.find((item) => item.id === movie.id)) return prev;
      return [...prev, movie];
    });
  };

  const removeFromList = (id) => {
    setMyList((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <MyListContext.Provider value={{ myList, addToList, removeFromList }}>
      {children}
    </MyListContext.Provider>
  );
};

export const useMyList = () => useContext(MyListContext);
