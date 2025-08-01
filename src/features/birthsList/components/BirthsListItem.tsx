import type { Birth } from "../../../types/api.types";

interface BirthsListItemProps {
    item: Birth;
}

export const BirthsListItem = ({ item }: BirthsListItemProps) => {
    return (
        <div>
            <h3>
                {item.text} {item.year}
            </h3>
        </div>
    );
};
