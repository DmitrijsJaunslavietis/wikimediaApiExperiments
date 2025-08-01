import { useEffect, useState } from "react";
import { useAppDispatch } from "../../../app/hooks";
import { setBirthsList } from "../components/birthsListSlice";
import { useLazyFetchBirthsListQuery } from "../../../app/api";
import dayjs from "dayjs";
import { BirthsList } from "../components/BirthsList";
import { Modal } from "../../../components/Modal";

export const BirthsListPage = () => {
    const [fetchBirthsList, { data, isFetching, isError }] =
        useLazyFetchBirthsListQuery();

    const [modalIsOpen, setModalIsOpen] = useState(false);
    const dispatch = useAppDispatch();

    const fetchListHandler = () => {
        const month = dayjs().format("MM");
        const day = dayjs().format("DD");
        fetchBirthsList({ month, day });
    };

    useEffect(() => {
        if (!data || data.length === 0) return;
        dispatch(setBirthsList(data));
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
            <button onClick={fetchListHandler}>Born today</button>
            <BirthsList />
            <Modal
                isOpen={modalIsOpen}
                onRequestClose={() => setModalIsOpen(false)}
            >
                <h2>Error!</h2>
                <p>
                    An error occurred while fetching the data.
                </p>
            </Modal>
        </>
    );
};
