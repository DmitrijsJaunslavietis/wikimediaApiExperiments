import { render } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Pagination } from "./Pagination";

describe("Pagination", () => {
    test("should render text with total items", () => {
        render(
            <Pagination
                currentPage={1}
                onPageChange={() => {}}
                offset={0}
                maxItems={10}
                totalItems={5}
            />
        );
        const text = document.querySelector(".pagination-items-info");
        expect(text?.textContent).toBe("Showing 1 to 5 of 5 items");
    });
    test("should render pagination controls", () => {
        render(
            <Pagination
                currentPage={1}
                onPageChange={() => {}}
                offset={0}
                maxItems={10}
                totalItems={11}
            />
        );
        const controls = document.querySelector(".pagination-controls");
        expect(controls).toBeInTheDocument();
    });
    test("shouldnt render pagination controls", () => {
        render(
            <Pagination
                currentPage={1}
                onPageChange={() => {}}
                offset={0}
                maxItems={10}
                totalItems={9}
            />
        );
        const controls = document.querySelector(".pagination-controls");
        expect(controls).not.toBeInTheDocument();
    });
    //More tests can be added here to check other functionalities
});
