import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: [],
};

export const internshipSlice = createSlice({
  name: "internshipImages",
  initialState,
  reducers : {
    setInternshipImages: (state, data) => {
      const arr = state.value;
      arr.push(data);
      state.value = arr;
    },
    internshipImageEmpty: (state) => {
      state.value = [];
    },
  },
});

export const {setInternshipImages,internshipImageEmpty} = internshipSlice.actions;

export default internshipSlice.reducer;
