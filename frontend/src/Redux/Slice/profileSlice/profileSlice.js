import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: false,
}

export const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setProfile : (state) => {
        if(state.value){
            state.value = false;
        }
        else{
            state.value = true;
        }
    }
  },
})

// Action creators are generated for each case reducer function
export const { setProfile } = profileSlice.actions

export default profileSlice.reducer