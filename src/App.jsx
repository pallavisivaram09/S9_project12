import { useState } from "react";
import "./App.css";

function App() {
  const [showModal, setShowModal] = useState(false);
  const [page, setPage] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  const closeModal = () => {
    setShowModal(false);
    setPage("");
  };

  return (
    <div className="wrapper">

      {!loggedIn && !showModal && (
        <button className="btn openBtn" onClick={() => setShowModal(true)}>
          Open Login
        </button>
      )}

      {showModal && !loggedIn && (
        <div className="overlay">
          <div className="modal">

            {!page && (
              <>
                <h2>Choose Option</h2>
                <button className="btn" onClick={() => setPage("login")}>Login</button>
                <button className="btn" onClick={() => setPage("register")}>Register</button>
                <button className="linkBtn" onClick={closeModal}>Close</button>
              </>
            )}

            {page === "login" && (
              <>
                <h2>Login</h2>
                <input
                  placeholder="Username"
                  onChange={(e) => setUsername(e.target.value)}
                />
                <input type="password" placeholder="Password" />
                <button
                  className="btn"
                  onClick={() => {
                    setLoggedIn(true);
                    closeModal();
                  }}>
                  Login
                </button>
                <button className="linkBtn" onClick={() => setPage("")}>Back</button>
              </>
            )}

            {page === "register" && (
              <>
                <h2>Register</h2>
                <input
                  placeholder="Username"
                  onChange={(e) => setUsername(e.target.value)}
                />
                <input placeholder="Email" />
                <input type="password" placeholder="Password" />
                <button
                  className="btn"
                  onClick={() => {
                    setLoggedIn(true);
                    closeModal();
                  }}>
                  Register
                </button>
                <button className="linkBtn" onClick={() => setPage("")}>Back</button>
              </>
            )}

          </div>
        </div>
      )}

      {loggedIn && (
        <div className="dashboard">
          <h1>Dashboard</h1>
          <p>Welcome {username || "User"} 🎉</p>
          <button className="btn logoutBtn" onClick={() => setLoggedIn(false)}>
            Logout
          </button>
        </div>
      )}

    </div>
  );
}

export default App;
