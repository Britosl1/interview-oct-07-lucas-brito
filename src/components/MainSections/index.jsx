import { Box, Typography } from "@mui/material";

// { "label": "pos" | "neg" | "neutral", "probability": { "pos": 0.7, "neg": 0.1, "neutral": 0.2 } }

export default function MainSections({ label, pos, neg, neutral }) {
  console.log(label, pos, neg, neutral);
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 1,
        border: "1px solid black",
        padding: 1,
        maxWidth: "250px",
      }}
    >
      <Typography>{label}</Typography>
      <Box sx={{ display: "flex", gap: 1 }}>
        <Typography>{pos}</Typography>
        <Typography>{neg}</Typography>
        <Typography>{neutral}</Typography>
      </Box>
    </Box>
  );
}
