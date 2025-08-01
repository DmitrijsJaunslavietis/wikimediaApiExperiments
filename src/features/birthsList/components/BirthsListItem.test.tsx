import { render } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { BirthsListItem } from "./BirthsListItem";

describe("BirthListItem", () => {
    test("should show text and year", () => {
        renderPage();
        const item = document.querySelector(".births-list-item");
        expect(item?.textContent).toBe("Test Birth 2023");
    });
    //More tests can be added here to check other functionalities
});

const renderPage = () => {
    return render(<BirthsListItem item={{ text: "Test Birth", year: 2023 }} />);
};
