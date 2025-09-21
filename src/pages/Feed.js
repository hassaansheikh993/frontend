import { useEffect, useState, useContext } from "react";
import API from "../api";
import { AuthContext } from "../context/AuthContext";
import {
  Container,
  Card,
  CardContent,
  CardActions,
  TextField,
  Button,
  Typography,
  Box,
} from "@mui/material"

export default function Feed() {
  const [newPost, setNewPost] = useState({ title: "", content: "" });
  const { user } = useContext(AuthContext);


  

  const createPost = async (e) => {
    e.preventDefault();
    if (!newPost.title.trim() || !newPost.content.trim()) return;
    await API.post("/posts", newPost);
    setNewPost({ title: "", content: "" });
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      {/* Create Post Card */}
      {user && (
        <Card sx={{ mb: 4, boxShadow: 3 }}>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Create a New Post
            </Typography>
            <Box
              component="form"
              onSubmit={createPost}
              sx={{ display: "flex", flexDirection: "column", gap: 2 }}
            >
              <TextField
                label="Title"
                variant="outlined"
                fullWidth
                value={newPost.title}
                onChange={(e) =>
                  setNewPost({ ...newPost, title: e.target.value })
                }
              />
              <TextField
                label="Content"
                variant="outlined"
                multiline
                rows={4}
                fullWidth
                value={newPost.content}
                onChange={(e) =>
                  setNewPost({ ...newPost, content: e.target.value })
                }
              />
              <CardActions sx={{ justifyContent: "flex-end" }}>
                <Button type="submit" variant="contained" color="primary">
                  Post
                </Button>
              </CardActions>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Posts Feed */}
    </Container>
  );
}
