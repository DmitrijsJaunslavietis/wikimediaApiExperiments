import { useEffect, useState } from "react";
import { Pagination } from "../../../components/Pagination";
import type { PaginationType } from "../../../components/pagination.types";
import type { Sorter } from "../../../components/sorter.types";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { selectBirthsList, setBirthsList } from "../components/birthsListSlice";
import { useLazyFetchBirthsListQuery } from "../../../app/api";
import dayjs from "dayjs";
import ReactModal from "react-modal";

export const BirthsListPage = () => {
    const [fetchBirthsList, { data, isFetching, isError }] =
        useLazyFetchBirthsListQuery();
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
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const dispatch = useAppDispatch();
    const births = useAppSelector(selectBirthsList);

    const fetchListHandler = () => {
        const month = dayjs().format("MM");
        const day = dayjs().format("DD");
        fetchBirthsList({ month, day });
    };

    useEffect(() => {
        if (!data || data.length === 0) return;
        dispatch(setBirthsList(data));
        setPagination(prev => ({
            ...prev,
            currentPage: 1,
            offset: 0,
            totalItems: data.length,
        }));
    }, [data, dispatch]);

    useEffect(() => {
        if (isError) {
            setModalIsOpen(true);
        }
    }, [isError]);

    if (isFetching) {
        return <div>Loading...</div>;
    }

    return (
        <>
            <button
                onClick={() => {
                    setPagination(prev => ({
                        ...prev,
                        currentPage: 1,
                        offset: 0,
                    }));
                    setSorter(prev => ({
                        ...prev,
                        sortOrder: prev.sortOrder === "asc" ? "desc" : "asc",
                    }));
                }}
            >
                Sort by year:{" "}
                {sorter.sortOrder === "desc" ? "Descending" : "Ascending"}
            </button>
            <button onClick={fetchListHandler}>Born today</button>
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
                    <div key={item.text}>
                        <h3>
                            {item.text} {item.year}
                        </h3>
                    </div>
                ))}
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
            <ReactModal
                isOpen={modalIsOpen}
                onRequestClose={() => setModalIsOpen(false)}
                style={{
                    content: {
                        top: "50%",
                        left: "50%",
                        right: "auto",
                        bottom: "auto",
                        marginRight: "-50%",
                        transform: "translate(-50%, -50%)",
                    },
                }}
            >
                <h2 style={{ color: "black" }}>Error!</h2>
                <p style={{ color: "black" }}>
                    An error occurred while fetching the data.
                </p>
            </ReactModal>
        </>
    );
};
