import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { auth } from "./firebase/firebase";
import { onAuthStateChanged } from "firebase/auth";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import MovieList from "./pages/MovieList";
import MovieReview from "./pages/MovieReview";
import Navbar from "./components/Navbar";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsub();
  }, []);

  return (
    <>
      {user && <Navbar />}
      <Routes>
        <Route path="/" element={!user ? <Login /> : <Navigate to="/movies" />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/movies"
          element={user ? <MovieList /> : <Navigate to="/" />}
        />
        <Route
          path="/review/:id"
          element={user ? <MovieReview /> : <Navigate to="/" />}
        />
      </Routes>
    </>
  );
}

export default App;