import { Button } from "./Button";
import type { Sorter } from "./sorter.types";

interface SorterProps {
    onClick: () => void;
    sorter: Sorter;
}

export const SorterToggle = ({ sorter, onClick }: SorterProps) => {
    return (
        <Button onClick={onClick}>
            {sorter.sortOrder === "desc" ? "Descending" : "Ascending"}
        </Button>
    );
};
