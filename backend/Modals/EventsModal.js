const { promisify_connection } = require('../Connection/helpingTools');
const { formidable } = require('../Connection/helpingTools');
const { fs } = require('../Connection/helpingTools');
const { path } = require('../Connection/helpingTools');




exports.CreateEvent = async (data) => {

    await promisify_connection(`
    CREATE TABLE IF NOT EXISTS events (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(100) NOT NULL,
        description VARCHAR(500) NOT NULL,
        image TEXT NULL
    )
`);


    const query = ` INSERT INTO events (title, description, image) VALUES (?, ?, ?)`;
    const values = [
        data.title,
        data.description,
        data.image
    ];
    return await promisify_connection(query, values);
}


exports.getEvent = async () => {
    const query = `select * from events`;
    return await promisify_connection(query);
}

exports.getEventById = async (id) => {
    const query = `select * from events where id=?`
    const obj = await promisify_connection(query, id);
    return obj[0];
}




exports.updateEvent = async (data) => {
    let query = ` UPDATE events SET title = ?, description = ?`;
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



exports.deleteEvent = async (id) => {
    const query = ` DELETE from events WHERE id = ?`;
    return await promisify_connection(query, id);
}