import { useEffect, useState } from "react";
import { Pagination } from "../../../components/Pagination";
import { fetchBirthsList } from "../components/birthsListApi";
import type { PaginationType } from "../../../components/pagination.types";
import type { Sorter } from "../../../components/sorter.types";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { selectBirthsList, setBirthsList } from "../components/birthsListSlice";

export const BirthsListPage = () => {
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
    const dispatch = useAppDispatch();
    const births = useAppSelector(selectBirthsList);

    const fetchListHandler = () => {
        fetchBirthsList()
            .then((data) => {
                dispatch(setBirthsList(data));
                setPagination((prev) => ({
                    ...prev,
                    currentPage: 1,
                    offset: 0,
                    totalItems: data.length,
                }));
            })
            .catch((error) => {
                console.error("Failed to fetch births list:", error);
            });
    };

    useEffect(() => {
        console.log(births);
    }, [births]);

    return (
        <>
            <button
                onClick={() => {
                    setPagination((prev) => ({
                        ...prev,
                        currentPage: 1,
                        offset: 0,
                    }));
                    setSorter((prev) => ({
                        ...prev,
                        sortOrder: prev.sortOrder === "asc" ? "desc" : "asc",
                    }));
                }}
            >
                Sort by year order:{" "}
                {sorter.sortOrder === "asc" ? "Descending" : "Ascending"}
            </button>
            <button onClick={fetchListHandler}>Fetch born today list</button>
            {births
                .filter((item) => item.year > 0)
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
                .map((item) => (
                    <div key={item.text}>
                        <h3>
                            {item.text} {item.year}
                        </h3>
                    </div>
                ))}
            <Pagination
                currentPage={pagination.currentPage}
                onPageChange={(page) =>
                    setPagination((prev) => ({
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
