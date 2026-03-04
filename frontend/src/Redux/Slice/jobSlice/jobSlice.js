import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value : [],
}

export const jobSlice = createSlice({
    name : "jobImages",
    initialState,
    reducers : {
        setJobImages : (state,data)=>{
           const arr = state.value; 
           arr.push(data);    
           state.value = arr;
        },

        jobImageEmpty : (state)=>{
           state.value = []; 
        }
    }
})

export const {setJobImages,jobImageEmpty} = jobSlice.actions;

export default jobSlice.reducer; 