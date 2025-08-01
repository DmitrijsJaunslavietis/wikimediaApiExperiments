import type { Birth } from "../../../types/api.types";

interface BirthsListItemProps {
    item: Birth;
}

export const BirthsListItem = ({ item }: BirthsListItemProps) => {
    return (
        <li>
            <h3 className="births-list-item">
                {item.text} {item.year}
            </h3>
        </li>
    );
};
