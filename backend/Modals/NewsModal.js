const { promisify_connection } = require('../Connection/helpingTools');
const { formidable } = require('../Connection/helpingTools');
const { fs } = require('../Connection/helpingTools');
const { path } = require('../Connection/helpingTools');




exports.CreateNews = async (data) => {

    await promisify_connection(`
    CREATE TABLE IF NOT EXISTS latestnews (
        id INT AUTO_INCREMENT PRIMARY KEY,
        type VARCHAR(10) NOT NULL,
        title VARCHAR(100) NOT NULL,
        description VARCHAR(500) NOT NULL,
        image TEXT NULL
    )
`);


    const query = ` INSERT INTO latestnews (type, title, description, image) VALUES (?, ?, ?, ?)`;
    const values = [
        data.type,
        data.title,
        data.description,
        data.image
    ];

    return await promisify_connection(query, values);
}


exports.getNews = async () => {
    const query = `select * from latestnews`;
    return await promisify_connection(query);
}

exports.getNewsById = async (id) => {
    const query = `select * from latestnews where id=?`
    const obj = await promisify_connection(query, id);
    return obj[0];
}




exports.updateNews = async (data) => {
    let query = ` UPDATE latestnews SET type = ?, title = ?, description = ?`;
    const values = [
        data.type,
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



exports.deleteNews = async (id) => {
    const query = ` DELETE from latestnews WHERE id = ?`;
    return await promisify_connection(query, id);
}