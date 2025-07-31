import type { Birth } from "../../../types/api.types";

export const fetchBirthsList = () =>
    fetch(
        `https://api.wikimedia.org/feed/v1/wikipedia/en/onthisday/births/07/30`
    )
        .then((response: Response) => {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.json();
        })
        .then((data: { births: Birth[] }) => data.births)
        .catch((error) => {
            console.error(
                "There has been a problem with your fetch operation:",
                error
            );
            throw error;
        });
