import React, { createContext, useState } from "react";
import { MDBModal, MDBModalBody, MDBModalContent, MDBModalDialog } from "mdb-react-ui-kit";
import AdminLogin from "../Home/AdminLogin";


export const NewContext = createContext();

const ContextProvider = ({ children }) => {
    const [showLoginModel, setShowLoginModel] = useState(false);

    return (
        <NewContext.Provider value={{ setShowLoginModel }}>

            <MDBModal open={showLoginModel} tabIndex='-1' onClose={() => setShowLoginModel(false)}>
                <MDBModalDialog centered>
                    <MDBModalContent>
                        <MDBModalBody className="pt-0 ps-0 pe-0 pb-0">
                            <AdminLogin />
                        </MDBModalBody>
                    </MDBModalContent>
                </MDBModalDialog>
            </MDBModal>

            {children}
        </NewContext.Provider>
    )
}
export default ContextProvider;