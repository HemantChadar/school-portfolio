const { promisify_connection } = require('../Connection/helpingTools');
const { formidable } = require('../Connection/helpingTools');
const { fs } = require('../Connection/helpingTools');
const { path } = require('../Connection/helpingTools');


exports.CreateToppers = async (data) => {

    await promisify_connection(`
    CREATE TABLE IF NOT EXISTS toppers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        class INT NOT NULL,
        marks VARCHAR(50) NOT NULL,
        image TEXT NOT NULL
    )
`);



    const query = ` INSERT INTO toppers (name, class, marks, image) VALUES (?, ?, ?, ?)`;
    const values = [
        data.name,
        data.class,
        data.marks,
        data.image
    ];
    return await promisify_connection(query, values);
}


exports.getToppers = async () => {
    const query = `select * from toppers`;
    return await promisify_connection(query);
}

exports.getToppersById = async (id) => {
    const query = `select * from toppers where id=?`
    const obj = await promisify_connection(query, id);
    return obj[0];
}




exports.updateToppers = async (data) => {
    let query = ` UPDATE toppers SET name = ?, class = ?, marks = ?`;
    const values = [
        data.name,
        data.class,
        data.marks, 

    ];

    if (data.image) {
        query += `, image = ?`;
        values.push(data.image);
    }

    query += ` WHERE id = ?`;
    values.push(data.id);



    return await promisify_connection(query, values);
}



exports.deleteToppers = async (id) => {
    const query = ` DELETE from toppers WHERE id = ?`;
    return await promisify_connection(query, id);
}