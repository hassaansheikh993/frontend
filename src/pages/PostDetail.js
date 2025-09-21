import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import API from "../api";
import { AuthContext } from "../context/AuthContext";
import {
  Container,
  Typography,
  Card,
  CardContent,
  CardHeader,
  CardActions,
  TextField,
  Button,
  Avatar,
  Box,
  Divider,
  IconButton,
  Tooltip,
} from "@mui/material";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ThumbDownIcon from "@mui/icons-material/ThumbDown";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const loadData = async () => {
      const resPost = await API.get(`/posts/${id}`);
      setPost(resPost.data);

      const resComments = await API.get(`/comments?postId=${id}`);
      setComments(resComments.data);
    };
    loadData();
  }, [id]);

  const addComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    await API.post(`/comments/${id}`, { content: newComment });
    setNewComment("");
    const res = await API.get(`/comments?postId=${id}`);
    setComments(res.data);
  };

  const handleVote = async (vote) => {
    try {
      await API.post(`/posts/${id}/vote`, { vote });
      const resPost = await API.get(`/posts/${id}`);
      setPost(resPost.data);
    } catch (err) {
      console.error("Vote error:", err.response?.data || err.message);
    }
  };

  if (!post) return <Typography sx={{ mt: 4 }}>Loading...</Typography>;

  const score = post.votes?.reduce((sum, v) => sum + v.vote, 0) || 0;

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      {/* Post Detail */}
      <Card sx={{ mb: 4, boxShadow: 4 }}>
        <CardHeader
          avatar={<Avatar src={post.user?.avatar} alt={post.user?.username} />}
          title={post.user?.username}
          subheader={new Date(post.createdAt).toLocaleString()}
        />
        <CardContent>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            {post.title}
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            {post.content}
          </Typography>
        </CardContent>
        <CardActions>
          <Tooltip title="Upvote">
            <IconButton color="success" onClick={() => handleVote(1)}>
              <ThumbUpIcon />
            </IconButton>
          </Tooltip>
          <Typography>{score}</Typography>
          <Tooltip title="Downvote">
            <IconButton color="error" onClick={() => handleVote(-1)}>
              <ThumbDownIcon />
            </IconButton>
          </Tooltip>
        </CardActions>
      </Card>

      <Divider sx={{ mb: 3 }} />

      {/* Comments Section */}
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Comments
      </Typography>

      {/* Add Comment */}
      {user && (
        <Card sx={{ mb: 3, boxShadow: 2 }}>
          <CardContent>
            <Box display="flex" gap={2}>
              <Avatar src={user.avatar} alt={user.username} />
              <TextField
                label="Write a comment..."
                variant="outlined"
                multiline
                fullWidth
                minRows={2}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />
            </Box>
          </CardContent>
          <CardActions sx={{ justifyContent: "flex-end" }}>
            <Button
              variant="contained"
              color="primary"
              onClick={addComment}
              disabled={!newComment.trim()}
              sx={{ borderRadius: 2 }}
            >
              Post Comment
            </Button>
          </CardActions>
        </Card>
      )}

      {/* Comment List */}
      {comments.map((c) => (
        <Card key={c._id} sx={{ mb: 2, boxShadow: 1 }}>
          <CardHeader
            avatar={<Avatar src={c.user?.avatar} alt={c.user?.username} />}
            title={c.user?.username}
            subheader={new Date(c.createdAt).toLocaleString()}
          />
          <CardContent>
            <Typography variant="body2">{c.content}</Typography>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}
