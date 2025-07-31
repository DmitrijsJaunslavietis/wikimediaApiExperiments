import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Birth } from "../../../types/api.types";
import type { RootState } from "../../../app/store";

export interface BirthsListState {
    births: Birth[];
} 

const initialState: BirthsListState = {
    births: [],
};

export const birthsListSlice = createSlice({
    name: "birthsList",
    initialState,
    reducers: {
        setBirthsList: (state, action: PayloadAction<Birth[] | []>) => {
            state.births = action.payload;
        },
    },
});

export default birthsListSlice.reducer;
export const { setBirthsList } = birthsListSlice.actions;
export const selectBirthsList = (state: RootState) => state.birthsList.births;
