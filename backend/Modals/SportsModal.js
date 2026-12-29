const { promisify_connection } = require('../Connection/helpingTools');
const { formidable } = require('../Connection/helpingTools');
const { fs } = require('../Connection/helpingTools');
const { path } = require('../Connection/helpingTools');



exports.CreateSports = async (data) => {

    await promisify_connection(`
    CREATE TABLE IF NOT EXISTS sports (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(100) NOT NULL,
        description VARCHAR(500) NOT NULL,
        image TEXT NULL
    )
`);


    const query = ` INSERT INTO sports (title, description, image) VALUES (?, ?, ?)`;
    const values = [
        data.title,
        data.description,
        data.image
    ];
    return await promisify_connection(query, values);
}


exports.getSports = async () => {

    const query = `select * from sports`;
    return await promisify_connection(query);
}

exports.getSportsById = async (id) => {
    const query = `select * from sports where id=?`
    const obj = await promisify_connection(query, id);
    return obj[0];
}




exports.updateSports = async (data) => {
    let query = ` UPDATE sports SET title = ?, description = ?`;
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



exports.deleteSports = async (id) => {
    const query = ` DELETE from sports WHERE id = ?`;
    return await promisify_connection(query, id);
}