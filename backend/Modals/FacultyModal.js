 const { promisify_connection } = require('../Connection/helpingTools');
 const { formidable } = require('../Connection/helpingTools');
 const { fs } = require('../Connection/helpingTools');
 const { path } = require('../Connection/helpingTools'); 




exports.CreateFaculty = async (data) => {

    await promisify_connection(`
    CREATE TABLE IF NOT EXISTS faculty (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        designation VARCHAR(500) NOT NULL,
        image TEXT NULL
    )
`);


    const query = ` INSERT INTO faculty (name, designation, image) VALUES (?, ?, ?)`;
    const values = [
        data.name,
        data.designation,
        data.image
    ];
    return await promisify_connection(query, values);
}


exports.getFaculty = async () => {

    const query = `select * from faculty`;
    return await promisify_connection(query);
}

exports.getFacultyById = async (id) => {
    const query = `select * from faculty where id=?`
    const obj = await promisify_connection(query, id);
    return obj[0];
}




exports.updateFaculty = async (data) => {
    let query = ` UPDATE faculty SET name = ?, designation = ?`;
    const values = [
        data.name,
        data.designation 
    ];
        if (data.image) {
        query += `, image = ?`;
        values.push(data.image);
    }
    query += ` WHERE id = ?`;
    values.push(data.id);
    return await promisify_connection(query, values);
}



exports.deleteFaculty = async (id) => {
    const query = ` DELETE from faculty WHERE id = ?`;
    return await promisify_connection(query, id);
}