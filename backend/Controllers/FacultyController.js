const { successMessage, errorMessage } = require("../Connection/helpingTools");
const { CreateFaculty, getFacultyById, getFaculty, updateFaculty, deleteFaculty } = require("../Modals/FacultyModal");

exports.CreateFaculty = async (req, res) => {
    const image = req?.file ? `https://school-portfolio-o6si.onrender.com/uploads/${req?.file?.filename}` : null;
    const data = {
        name: req.body?.name,
        designation: req.body?.designation,
        image: image,
    }
    try {
        const result = await CreateFaculty(data);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data add Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}




exports.getFaculty = async (req, res) => {
    let message = {}
    try {
        if (req?.body?.id) {
            const result = await getFacultyById(req.body.id);
            if (result) { res.status(200).json(successMessage("data get Succesfully!", result)) }
            else { res.status(500).json(errorMessage("id is invalid")) }
        } else {
            const result = await getFaculty();
            if (result?.length && result?.length > 0) { res.status(200).json(successMessage("data get Succesfully!", result)) }
            else { res.status(200).json(errorMessage("data is not availble")) }
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}



exports.updateFaculty = async (req, res) => { 
    const image = req.file ? `https://school-portfolio-o6si.onrender.com/uploads/${req.file.filename}` : null;
    const data = {
        name: req.body?.name,
        designation: req.body?.designation,
        image: image,
        id: req.body?.id,
    }
    try {
       const result = await updateFaculty(data);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data add Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}




exports.deleteFaculty = async (req, res) => { 
    try {
       const result =  await deleteFaculty(req.body.id);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data add Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}