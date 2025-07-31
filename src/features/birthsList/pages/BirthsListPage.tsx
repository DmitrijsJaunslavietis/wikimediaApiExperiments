import { useState } from "react";
import { Pagination } from "../../../components/Pagination";
import type { Birth } from "../../../types/api.types";
import { fetchBirthsList } from "../birthsListApi";
import type { PaginationType } from "../../../components/pagination.types";

export const BirthsListPage = () => {
    const [pagination, setPagination] = useState<PaginationType>({
        currentPage: 1,
        offset: 0,
        maxItems: 10,
        totalItems: 0
    });
    const [births, setBirths] = useState<Birth[] | []>([]); //Šo uz global store

    const fetchListHandler = () => {
        fetchBirthsList()
            .then((data) => {
                setBirths(data);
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
    return (
        <>
            <button onClick={fetchListHandler}>Fetch born today list</button>
            {births
                .slice(
                    pagination.offset,
                    pagination.offset + pagination.maxItems
                )
                .sort((a, b) => a.year - b.year)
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
