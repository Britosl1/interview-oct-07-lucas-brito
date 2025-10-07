import { configureStore } from '@reduxjs/toolkit'
import textAnalysisReducer from '../slices/analysisSlice'

export const store = configureStore({
  reducer: {
    textAnalysis: textAnalysisReducer,
  },
});
