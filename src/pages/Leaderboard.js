import { useEffect, useState } from "react";
import API from "../api";
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  TablePagination,
} from "@mui/material";

export default function Leaderboard() {
  const [leaders, setLeaders] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    API.get("/users/leaderboard").then((res) => setLeaders(res.data));
  }, []);
  

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Leaderboard
      </Typography>

      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="center">Rank</TableCell>
              <TableCell>User</TableCell>
              <TableCell align="center">Points</TableCell>
              <TableCell align="center">Posts</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {leaders
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((u, i) => (
                <TableRow key={u._id}>
                  <TableCell align="center">{page * rowsPerPage + i + 1}</TableCell>
                  <TableCell>{u.username}</TableCell>
                  <TableCell align="center">{u.score}</TableCell>
                  <TableCell align="center">{u.postsCount ?? 0}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
        <TablePagination
          component="div"
          count={leaders.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25]}
        />
      </TableContainer>
    </Container>
  );
}
