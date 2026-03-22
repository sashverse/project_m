import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "santhosh",
  email: "123",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state: any, action) => {
      state.name = action.payload.name;
      state.email = action.payload.email;
    },

    clearUser: () => initialState, // ✅ correct
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;