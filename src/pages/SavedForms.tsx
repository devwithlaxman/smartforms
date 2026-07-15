import { AppBar, Toolbar, Typography, Container } from "@mui/material";

export default function SavedForms() {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">
            Saved Forms
          </Typography>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 3 }}>
        <Typography variant="h5">
          Saved Forms Screen
        </Typography>
      </Container>
    </>
  );
}