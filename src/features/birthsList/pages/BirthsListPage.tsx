import { useEffect, useState } from "react";
import { useAppDispatch } from "../../../app/hooks";
import { setBirthsList } from "../components/birthsListSlice";
import { useLazyFetchBirthsListQuery } from "../../../app/api";
import dayjs from "dayjs";
import ReactModal from "react-modal";
import { BirthsList } from "../components/BirthsList";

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
