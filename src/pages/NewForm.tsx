import { AppBar, Toolbar, Typography, Container } from "@mui/material";

export default function NewForm() {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">
            New Form
          </Typography>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 3 }}>
        <Typography variant="h5">
          Form Screen
        </Typography>
      </Container>
    </>
  );
}