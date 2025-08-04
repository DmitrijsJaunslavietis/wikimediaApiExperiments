import { delay, http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { Provider } from "react-redux";
import { afterAll, afterEach, beforeAll, expect, test, vi } from "vitest";
import { store } from "./app/store";
import { BirthsListPage } from "./features/birthsList/pages/BirthsListPage";
import { fireEvent, render, screen } from "@testing-library/react";

window.scrollTo = vi.fn();

export const handlers = [
    http.get(
        "https://api.wikimedia.org/feed/v1/wikipedia/en/onthisday/births/:MM/:DD",
        async () => {
            await delay(150);
            return HttpResponse.json({
                births: [
                    {
                        text: "Barack Obama",
                        year: 1961,
                    },
                    {
                        text: "Louis Armstrong",
                        year: 1901,
                    },
                ],
            });
        }
    ),
];

const server = setupServer(...handlers);

// Enable API mocking before tests.
beforeAll(() => server.listen());

// Reset any runtime request handlers we may add during the tests.
afterEach(() => server.resetHandlers());

// Disable API mocking after the tests are done.
afterAll(() => server.close());

test("Loading state", async () => {
    render(<WrappedComponent />);
    expect(screen.getByText("No data available")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /born today/i }));
    expect(await screen.findByText(/loading/i)).toBeInTheDocument();
});

test("Displays data", async () => {
    render(<WrappedComponent />);
    fireEvent.click(screen.getByRole("button", { name: /born today/i }));
    expect(await screen.findByText(/barack Obama/i)).toBeInTheDocument();
});

test("Handles error", async () => {
    server.use(
        http.get(
            "https://api.wikimedia.org/feed/v1/wikipedia/en/onthisday/births/:MM/:DD",
            () => {
                return HttpResponse.json(
                    { error: "Network error" },
                    { status: 500 }
                );
            }
        )
    );

    render(<WrappedComponent />);
    fireEvent.click(screen.getByRole("button", { name: /born today/i }));
    expect(await screen.findByText("Error!")).toBeInTheDocument();
});

const WrappedComponent = () => {
    return (
        <Provider store={store}>
            <BirthsListPage />
        </Provider>
    );
};
