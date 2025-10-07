import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  textAnalysis: '',
}

export const textAnalysisSlice = createSlice({
  name: 'textAnalysis',
  initialState,
  reducers: {
    setTextAnalysis: (state, action) => {

      state.textAnalysis = action.payload
    },

  },
})

// Action creators are generated for each case reducer function
export const { setTextAnalysis } = textAnalysisSlice.actions

export default textAnalysisSlice.reducer