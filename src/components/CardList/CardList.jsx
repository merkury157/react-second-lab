import { Box } from "@mui/material";
import Card from "../Card/Card";

function CardList({ cards }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 3
      }}
    >
      {cards.map((card) => (
        <Card
          key={card.id}
          title={card.title}
          description={card.description}
          image={card.image}
        />
      ))}
    </Box>
  );
}

export default CardList;