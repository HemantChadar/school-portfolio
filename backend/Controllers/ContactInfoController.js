const { successMessage, errorMessage } = require("../Connection/helpingTools");
const { CreateContactInfo, getContactInfoById, getContactInfo, updateContactInfo, deleteContactInfo } = require("../Modals/ContactInfoModal");

exports.CreateContactInfo = async (req, res) => {
    const data = {
        address: req.body?.address,
        city: req.body?.city,
        state: req.body?.state,
        email: req.body?.email,
        phone: req.body?.phone,
        mobile: req.body?.mobile,
        whatsapp: req.body?.whatsapp,
        instagram: req.body?.instagram,
        facebook: req.body?.facebook,
        website: req.body?.website

    }
    try {
        const prevData = await getContactInfoById(1);
        if (prevData) {
            res.status(200).json(successMessage("Contact Info Already uplodaded!"))
        } else {
            const result = await CreateContactInfo(data);
            if (result.affectedRows) {
                res.status(200).json(successMessage("Data Add Successfully!"))
            }
        }

    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}




exports.getContactInfo = async (req, res) => {
    try {
        if (req?.body?.id) {
            const result = await getContactInfoById(req.body.id);
            if (result) { res.status(200).json(successMessage("data get Succesfully!", result)) }
            else { res.status(500).json(errorMessage("id is invalid")) }

        } else {
            const result = await getContactInfo();
            if (result?.length && result?.length > 0) { res.status(200).json(successMessage("data get Succesfully!", result)) }
            else { res.status(200).json(errorMessage("data is not availble")) }

        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}



exports.updateContactInfo = async (req, res) => {
    const image = req.file ? `https://school-portfolio-o6si.onrender.com/uploads/${req.file.filename}` : null;
    const data = {
        address: req.body?.address,
        city: req.body?.city,
        state: req.body?.state,
        email: req.body?.email,
        phone: req.body?.phone,
        mobile: req.body?.mobile,
        whatsapp: req.body?.whatsapp,
        instagram: req.body?.instagram,
        facebook: req.body?.facebook,
        website: req.body?.website,
        id: req.body?.id,

    }
    try {

        const result = await updateContactInfo(data);
        if (result.affectedRows) {
            res.status(200).json(successMessage("Data Updated Successfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}




exports.deleteContactInfo = async (req, res) => {
    try {
        const result = await deleteContactInfo(req.body.id);
        if (result.affectedRows) {
            res.status(200).json(successMessage("Data Updated Successfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}