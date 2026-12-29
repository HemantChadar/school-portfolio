const { errorMessage, successMessage } = require("../Connection/helpingTools");
const { adminLogin } = require("../Modals/AdminModal");






exports.adminLogin = async (req, res) => {
    try {
        const result = await adminLogin(req.body);
        if (result?.length && result?.length > 0) { res.status(200).json(successMessage("Admin Login successfully!", result)) }
        else { res.status(200).json(errorMessage("user id or password does not match")) }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}


