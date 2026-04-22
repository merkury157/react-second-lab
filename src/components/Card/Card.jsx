import {
  Card as MuiCard,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button
} from "@mui/material";

function Card({ title, description, image }) {
  const handleClick = () => {
    alert(title);
  };

  return (
    <MuiCard
      sx={{
        width: 300,
        borderRadius: 3,
        boxShadow: 3,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: 6
        }
      }}
    >
      <CardMedia
        component="img"
        height="180"
        image={image}
        alt={title}
      />

      <CardContent>
        <Typography variant="h6" component="div" gutterBottom>
          {title}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button variant="contained" onClick={handleClick}>
          Дізнатися більше
        </Button>
      </CardActions>
    </MuiCard>
  );
}

export default Card;