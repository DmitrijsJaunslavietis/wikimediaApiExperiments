import type { Sorter } from "./sorter.types";

interface SorterProps {
    onClick: () => void;
    sorter: Sorter;
}

export const SorterToggle = ({ sorter, onClick }: SorterProps) => {
    return (
        <button onClick={onClick}>
            {sorter.sortOrder === "desc" ? "Descending" : "Ascending"}
        </button>
    );
};
