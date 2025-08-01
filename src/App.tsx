import ReactModal from "react-modal";
import "./App.scss";
import { BirthsListPage } from "./features/birthsList/pages/BirthsListPage";

ReactModal.setAppElement("#root");

function App() {
    return (
        <>
            <BirthsListPage />
        </>
    );
}

export default App;
