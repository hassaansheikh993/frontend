import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Box,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleDrawer = () => {
    setMobileOpen(!mobileOpen);
  };

  const menuItems = [
    { text: "Leaderboard", to: "/leaderboard" },
    ...(user
      ? [{ text: "Add Post", to: "/addpost" },
          { text: "Profile", to: "/profile" },
          { text: "Logout", action: logout },
        ]
      : [
          { text: "Login", to: "/login" },
          { text: "Register", to: "/register" },
        ]),
  ];

  return (
    <>
      <AppBar position="static" color="primary" sx={{ mb: 2 }}>
        <Toolbar>
          {/* Logo / Title */}
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              flexGrow: 1,
              textDecoration: "none",
              color: "inherit",
              fontWeight: "bold",
            }}
          >
            Community Forum
          </Typography>

          {/* Desktop Menu */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
            {menuItems.map((item, idx) =>
              item.to ? (
                <Button
                  key={idx}
                  component={Link}
                  to={item.to}
                  color="inherit"
                >
                  {item.text}
                </Button>
              ) : (
                <Button
                  key={idx}
                  onClick={item.action}
                  color="error"
                  variant="contained"
                  size="small"
                >
                  {item.text}
                </Button>
              )
            )}
          </Box>

          {/* Mobile Hamburger */}
          <IconButton
            edge="end"
            color="inherit"
            aria-label="menu"
            sx={{ display: { xs: "flex", md: "none" } }}
            onClick={toggleDrawer}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={toggleDrawer}
        PaperProps={{ sx: { width: 240 } }}
      >
        <Box
          display="flex"
          justifyContent="flex-end"
          alignItems="center"
          p={2}
        >
          <IconButton onClick={toggleDrawer}>
            <CloseIcon />
          </IconButton>
        </Box>
        <List>
          {menuItems.map((item, idx) =>
            item.to ? (
              <ListItem
                button
                key={idx}
                component={Link}
                to={item.to}
                onClick={toggleDrawer}
              >
                <ListItemText primary={item.text} />
              </ListItem>
            ) : (
              <ListItem
                button
                key={idx}
                onClick={() => {
                  item.action();
                  toggleDrawer();
                }}
              >
                <ListItemText primary={item.text} />
              </ListItem>
            )
          )}
        </List>
      </Drawer>
    </>
  );
}
