import { PayloadAction, createSlice } from '@reduxjs/toolkit';
 
const initialState: any = {
    user: null,
    token: null
};
 
export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials: (state, action: PayloadAction<any>) => {
            const { token, user } = action.payload;
            if (token !== undefined) state.token = token;
            if (user !== undefined) state.user = user;
        },
        logOut: state => {
            state.token = null;
            state.user = null;
        }
    }
});
 
export const { setCredentials, logOut } = authSlice.actions;
export default authSlice.reducer;

 