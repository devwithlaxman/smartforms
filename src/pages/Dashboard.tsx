import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Card,
  CardContent,
  Button,
  Stack
} from "@mui/material";

import { useNavigate } from "react-router-dom";
export default function Dashboard() {
    const navigate = useNavigate();
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">
            SmartForms
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Card>
          <CardContent>

            <Typography variant="h5" gutterBottom>
              Welcome 👋
            </Typography>

            <Typography sx={{ mb: 3 }}>
              Offline Form Application
            </Typography>

            <Stack spacing={2}>

              <Button
  variant="contained"
  onClick={() => navigate("/new")}
>
  New Form
</Button>

<Button
  variant="outlined"
  onClick={() => navigate("/saved")}
>
  Saved Forms
</Button>

            </Stack>

          </CardContent>
        </Card>
      </Container>
    </>
  );
}