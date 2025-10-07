import { Box } from "@mui/material";
import TextAnalysisPanel from "../../components/TextAnalysisPanel";
import MainSections from "../../components/MainSections";
import AnalysisResultPanel from "../../components/AnalysisResultPanel";
import { useSelector } from "react-redux";

const mockSections = [
  { label: "pos", probability: { pos: 0.7, neg: 0.1, neutral: 0.2 } },
  { label: "neg", probability: { pos: 0.1, neg: 0.7, neutral: 0.2 } },
];

export default function Dashboard() {
  const resultText = useSelector((state) => state.textAnalysis.textAnalysis);
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        alignItems: "center",
        justifyContent: "center",
        height: "calc(100vh - 64px)",
      }}
    >
      <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
        {mockSections.map((section) => (
          <MainSections
            key={section.label}
            label={section.label}
            pos={section.probability.pos}
            neg={section.probability.neg}
            neutral={section.probability.neutral}
          />
        ))}
      </Box>
      <TextAnalysisPanel />
      <AnalysisResultPanel resultText={resultText} />
    </Box>
  );
}
