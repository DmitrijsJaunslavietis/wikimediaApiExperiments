import ReactModal from "react-modal";
import "./components.scss";

export const Modal = (props: ReactModal.Props) => {
    return (
        <ReactModal
            className={"modal-content"}
            {...props}
        >
            {props.children}
        </ReactModal>
    );
};
