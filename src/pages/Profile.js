import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../api";

export default function Profile() {
  const { user } = useContext(AuthContext);
  const [me, setMe] = useState(null);

  useEffect(() => {
    API.get("/users/me").then(res => setMe(res.data));
  }, []);

  if (!me) return <p>Loading...</p>;

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-bold">{me.user.username}</h1>
      <p>Score: {me.user.score}</p>
      <p>{me.user.bio}</p>
      <h2 className="font-bold mt-4">My Posts</h2>
      {me.posts.map(p => <div key={p._id}>{p.title}</div>)}
    </div>
  );
}
