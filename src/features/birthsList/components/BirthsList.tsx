import { useEffect, useState } from "react";
import { Pagination } from "../../../components/Pagination";
import type { PaginationType } from "../../../components/pagination.types";
import type { Sorter } from "../../../components/sorter.types";
import { useAppSelector } from "../../../app/hooks";
import { selectBirthsList } from "./birthsListSlice";
import { BirthsListItem } from "./BirthsListItem";
import { SorterToggle } from "../../../components/SorterToggle";

export const BirthsList = () => {
    const [pagination, setPagination] = useState<PaginationType>({
        currentPage: 1,
        offset: 0,
        maxItems: 10,
        totalItems: 0,
    });
    const [sorter, setSorter] = useState<Sorter>({
        sortBy: "year",
        sortOrder: "asc",
    });
    const births = useAppSelector(selectBirthsList);

    useEffect(() => {
        setPagination(prev => ({
            ...prev,
            currentPage: 1,
            offset: 0,
            totalItems: births.length,
        }));
    }, [births]);

    useEffect(() => {
        scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth",
        });
    }, [pagination]);

    return (
        <>
            {births.length === 0 ? (
                <div>No data available</div>
            ) : (
                <>
                    <h2>Who were born today</h2>
                    <SorterToggle
                        sorter={sorter}
                        onClick={() => {
                            setPagination(prev => ({
                                ...prev,
                                currentPage: 1,
                                offset: 0,
                            }));
                            setSorter(prev => ({
                                ...prev,
                                sortOrder:
                                    prev.sortOrder === "asc" ? "desc" : "asc",
                            }));
                        }}
                    />
                </>
            )}
            <ul className="births-list">
                {births
                    .filter(item => item.year > 0)
                    .sort((a, b) => {
                        if (sorter.sortBy === "year") {
                            return sorter.sortOrder === "asc"
                                ? a.year - b.year
                                : b.year - a.year;
                        }
                        return 0;
                    })
                    .slice(
                        pagination.offset,
                        pagination.offset + pagination.maxItems
                    )
                    .map(item => (
                        <BirthsListItem key={item.text} item={item} />
                    ))}
            </ul>
            <Pagination
                currentPage={pagination.currentPage}
                onPageChange={page =>
                    setPagination(prev => ({
                        ...prev,
                        currentPage: page,
                        offset: (page - 1) * prev.maxItems,
                    }))
                }
                offset={pagination.offset}
                maxItems={pagination.maxItems}
                totalItems={pagination.totalItems}
            />
        </>
    );
};
