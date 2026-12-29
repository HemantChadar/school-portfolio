 const { promisify_connection } = require('../Connection/helpingTools');
 const { formidable } = require('../Connection/helpingTools');
 const { fs } = require('../Connection/helpingTools');
 const { path } = require('../Connection/helpingTools'); 




exports.CreateGallery = async (data) => {

    await promisify_connection(`
    CREATE TABLE IF NOT EXISTS gallery (
        id INT AUTO_INCREMENT PRIMARY KEY,
        image TEXT NULL
    )
`);


    const query = ` INSERT INTO gallery (image) VALUES (?)`;
    const values = [
        data.image
    ];
    return await promisify_connection(query, values);
}


exports.getGallery = async () => {

    const query = `select * from gallery`;
    return await promisify_connection(query);
}

exports.getGalleryById = async (id) => {
    const query = `select * from gallery where id=?`
    const obj = await promisify_connection(query, id);
    return obj[0];
}




exports.updateGallery = async (data) => {
    const query = ` UPDATE gallery SET image = ? WHERE id = ?`;
    const values = [
        data.image,
        data.id,

    ];
    return await promisify_connection(query, values);
}



exports.deleteGallery = async (id) => {
    const query = ` DELETE from gallery WHERE id = ?`;
    return await promisify_connection(query, id);
}