import { Box, Container, Typography } from "@mui/material";
import CardList from "./components/CardList/CardList";
import cardsData from "./data";

function App() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f8",
        py: 5
      }}
    >
      <Container>
        <Typography
          variant="h3"
          component="h1"
          align="center"
          gutterBottom
          sx={{ mb: 4, fontWeight: 700 }}
        >
          Галерея карток
        </Typography>

        <CardList cards={cardsData} />
      </Container>
    </Box>
  );
}

export default App;