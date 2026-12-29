const { promisify_connection } = require('../Connection/helpingTools');
const { formidable } = require('../Connection/helpingTools');
const { fs } = require('../Connection/helpingTools');
const { path } = require('../Connection/helpingTools');




exports.CreateService = async (data) => {
    await promisify_connection(`
    CREATE TABLE IF NOT EXISTS services (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(100) NOT NULL,
        description VARCHAR(500) NOT NULL,
        image TEXT NULL
    )
`);
    const query = ` INSERT INTO services (title, description, image) VALUES (?, ?, ?)`;
    const values = [
        data.title,
        data.description,
        data.image
    ];
    return await promisify_connection(query, values);
}


exports.getService = async () => {

    const query = `select * from services`;
    return await promisify_connection(query);
}

exports.getServiceById = async (id) => {
    const query = `select * from services where id=?`
    const obj = await promisify_connection(query, id);
    return obj[0];
}




exports.updateService = async (data) => {
    let query = ` UPDATE services SET title = ?, description = ?`;
    const values = [
        data.title,
        data.description
    ];
    if (data.image) {
        query += `, image = ?`;
        values.push(data.image);
    }
    query += ` WHERE id = ?`;
    values.push(data.id);

    return await promisify_connection(query, values);
}



exports.deleteService = async (id) => {
    const query = ` DELETE from services WHERE id = ?`;
    return await promisify_connection(query, id);
}