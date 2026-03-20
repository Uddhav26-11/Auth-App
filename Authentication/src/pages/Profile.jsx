import { useEffect, useState } from "react";

function Profile() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/auth/profile", {
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((data) => setMsg(data.msg));
  }, []);

  return (
    <div>
      <h2>Profile Page</h2>
      <p>{msg}</p>
    </div>
  );
}

export default Profile;