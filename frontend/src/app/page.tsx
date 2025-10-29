"use client";
import { useAuth } from "@/Store";
import { Typography, Button } from "@mui/material";

export default function HomePage() {
  const { user, logout } = useAuth();

  return (
    <main style={{ padding: 40 }}>
      <Typography variant="h5">
        Hello {user ? user.name : "World"} !!!
      </Typography>
      <Button onClick={logout} variant="outlined" sx={{ mt: 2 }}>
        Déconnexion
      </Button>
    </main>
  );
}
