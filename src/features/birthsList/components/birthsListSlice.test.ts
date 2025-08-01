import { describe, expect, test } from "vitest";
import reducer, { type BirthsListState, setBirthsList } from "./birthsListSlice";

describe("birthsListSlice", () => {
    test("should return the initial state", () => {
        expect(reducer(undefined, { type: "unknown" })).toEqual({ births: [] });
    });
    test("should handle setBirthsList", () => {
        const initialState: BirthsListState = { births: [] };
        const newBirths = [
            { text: "John Doe", year: 1990 },
            { text: "Jane Smith", year: 1985 },
        ];
        const expectedState: BirthsListState = { births: newBirths };

        expect(reducer(initialState, setBirthsList(newBirths))).toEqual(expectedState);
    });
    test("should handle setBirthsList with empty array", () => {
        const initialState: BirthsListState = { births: [{ text: "Old Birth", year: 2000 }] };
        const expectedState: BirthsListState = { births: [] };

        expect(reducer(initialState, setBirthsList([]))).toEqual(expectedState);
    });
});
