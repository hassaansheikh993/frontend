import { Typography, Box, Grid } from "@mui/material";
import PostCard from "./PostCard";
import { useEffect, useState } from "react";

import API from "../api";

export default function PostsList() {
  const [posts, setPosts] = useState([]);
   const fetchPosts = async () => {
    const res = await API.get("/posts");
    setPosts(res.data);
  };
  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <>
   {posts.length > 0 ? (
        <Grid container spacing={3}>
          {posts.map((p) => (
            <Grid item xs={12} sm={6} md={3} key={p._id}>
              <PostCard post={p} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography color="text.secondary" align="center">
          No posts yet. Be the first to share something!
        </Typography>
      )}
    </>
  );
}
