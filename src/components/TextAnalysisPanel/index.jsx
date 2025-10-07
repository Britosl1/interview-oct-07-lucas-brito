import { Box, Button, FormControl, TextField } from "@mui/material";
import { useState } from "react";
import { textProcessing } from "../../api/service";
import { useDispatch } from "react-redux";
import { setTextAnalysis } from "../../slices/analysisSlice";

export default function TextAnalysisPanel() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleTextChange = async () => {
    const response = await textProcessing(text);
    dispatch(setTextAnalysis(response));
    console.log(response);
  };

  return (
    <Box>
      <FormControl onSubmit={handleTextChange}>
        <TextField
          placeholder="MultiLine with rows: 2 and rowsMax: 4"
          multiline
          rows={2}
          maxRows={4}
          label="Text Analysis Panel"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button type="submit">Submit</Button>
      </FormControl>
    </Box>
  );
}
