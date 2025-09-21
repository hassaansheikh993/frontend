import { Link } from "react-router-dom";
import API from "../api";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  IconButton,
  Avatar,
  Divider,
  Box,
} from "@mui/material";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import ThumbDownAltIcon from "@mui/icons-material/ThumbDownAlt";

export default function PostCard({ post, refresh }) {
const handleVote = async (vote) => {
  try {
    const res = await API.post(`/posts/${post._id}/vote`, { vote: Number(vote) });
    refresh(); // still reloads, but now API returns updated post
  } catch (err) {
    console.error("Vote error:", err.response?.data || err.message);
  }
};


  const score = post.votes.reduce((sum, v) => sum + v.vote, 0);

  return (
    <Card className="mb-4 shadow-md">
      <CardContent>
        {/* Post Header */}
        <Box display="flex" alignItems="center" mb={2}>
          <Avatar
            src={post.user?.avatar || ""}
            alt={post.user?.username}
            sx={{ bgcolor: "primary.main", mr: 2 }}
          >
            {post.user?.username?.charAt(0).toUpperCase()}
          </Avatar>
          <Typography variant="subtitle1" fontWeight="bold">
            {post.user?.username}
          </Typography>
        </Box>

        {/* Title & Content */}
        <Typography variant="h6" gutterBottom>
          {post.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {post.content}
        </Typography>

        {/* Tags (if any) */}
        {post.tags?.length > 0 && (
          <Box mt={1} display="flex" gap={1} flexWrap="wrap">
            {post.tags.map((tag, idx) => (
              <span
                key={idx}
                className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs"
              >
                #{tag}
              </span>
            ))}
          </Box>
        )}
      </CardContent>

      <Divider />

      {/* Actions */}
      <CardActions>
        <IconButton color="success" onClick={() => handleVote(1)}>
          <ThumbUpAltIcon />
        </IconButton>
        <Typography variant="body2" fontWeight="bold">
          {score}
        </Typography>
        <IconButton color="error" onClick={() => handleVote(-1)}>
          <ThumbDownAltIcon />
        </IconButton>

        <Box ml="auto">
          <Link
            to={`/posts/${post._id}`}
            className="text-blue-600 flex items-center gap-1 hover:underline"
          >View
          </Link>
        </Box>
      </CardActions>
    </Card>
  );
}
