import React, { useState, useEffect } from "react";

function ProfileViewer() {
  const [user, setUser] = useState("Guest");

  useEffect(() => {
    if (user !== "Guest") {
      console.log(`User changed to ${user}`);
    }
  }, [user]); 

  const loginAsAlice = () => {
    setUser("Alice");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome, {user}!</h1>
      <button onClick={loginAsAlice}>
        Login as Alice
      </button>
    </div>
  );
}

export default ProfileViewer;