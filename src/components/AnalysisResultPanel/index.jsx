import { Box, Typography } from "@mui/material";

export default function AnalysisResultPanel({ resultText }) {
    return (
    <Box>
      <Typography>AnalysisResultPanel</Typography>
      <Box
        sx={{
          border: "1px solid black",
          padding: 1,
          display: "flex",
          maxWidth: "550px",
        }}
      >
        {resultText}
      </Box>
    </Box>
  );
}
