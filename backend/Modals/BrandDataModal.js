
const { promisify_connection } = require('../Connection/helpingTools');
const { formidable } = require('../Connection/helpingTools');
const { fs } = require('../Connection/helpingTools');
const { path } = require('../Connection/helpingTools');





exports.CreateBrandData = async (data) => {

    await promisify_connection(`
        CREATE TABLE IF NOT EXISTS brand_data (
            id INT PRIMARY KEY,
            brandName VARCHAR(255),
            ourSchoolDescription TEXT,
            ourSchoolImage TEXT,
            aboutUs VARCHAR(255),
            aboutUsDescription TEXT,
            ourMitionDescription TEXT,
            ourMitionImage TEXT,
            director VARCHAR(255),
            directorQualification VARCHAR(255),
            directorDescription TEXT,
            directorImage TEXT,
            academictitle VARCHAR(255),
            academicDiscription TEXT,
            logo TEXT
        )
    `);

    const query = `
        INSERT INTO brand_data
        (
            id,
            brandName,
            ourSchoolDescription,
            ourSchoolImage,
            aboutUs,
            aboutUsDescription,
            ourMitionDescription,
            ourMitionImage,
            director,
            directorQualification,
            directorDescription,
            directorImage,
            academictitle,
            academicDiscription,
            logo
        )
        VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)

        ON DUPLICATE KEY UPDATE
    brandName = COALESCE(VALUES(brandName), brandName),
    ourSchoolDescription = COALESCE(VALUES(ourSchoolDescription), ourSchoolDescription),
    ourSchoolImage = COALESCE(VALUES(ourSchoolImage), ourSchoolImage),
    aboutUs = COALESCE(VALUES(aboutUs), aboutUs),
    aboutUsDescription = COALESCE(VALUES(aboutUsDescription), aboutUsDescription),
    ourMitionDescription = COALESCE(VALUES(ourMitionDescription), ourMitionDescription),
    ourMitionImage = COALESCE(VALUES(ourMitionImage), ourMitionImage),
    director = COALESCE(VALUES(director), director),
    directorQualification = COALESCE(VALUES(directorQualification), directorQualification),
    directorDescription = COALESCE(VALUES(directorDescription), directorDescription),
    directorImage = COALESCE(VALUES(directorImage), directorImage),
    academictitle = COALESCE(VALUES(academictitle), academictitle),
    academicDiscription = COALESCE(VALUES(academicDiscription), academicDiscription),
    logo = COALESCE(VALUES(logo), logo);
    `;

    const values = [
        data?.brandName,
        data?.ourSchoolDescription,
        data?.ourSchoolImage,
        data?.aboutUs,
        data?.aboutUsDescription,
        data?.ourMitionDescription,
        data?.ourMitionImage,
        data?.director,
        data?.directorQualification,
        data?.directorDescription,
        data?.directorImage,
        data?.academictitle,
        data?.academicDiscription,
        data?.logo
    ];

    return await promisify_connection(query, values);
};


exports.getBrandData = async () => {
    const query = `SELECT * FROM brand_data`;

    const result = await promisify_connection(query);

    return result
};


exports.getBrandDataById = async (id) => {
    const query = `SELECT * FROM brand_data WHERE id = ?`;
    const result = await promisify_connection(query, [id]);
    return result[0];
};


exports.updateBrandData = async (data) => {
    let query = `
        UPDATE brand_data
        SET
            brandName = ?,
            ourSchoolDescription = ?,
            aboutUs = ?,
            aboutUsDescription = ?,
            ourMitionDescription = ?,
            director = ?,
            directorQualification = ?,
            directorDescription = ?,
            academictitle = ?,
            academicDiscription = ?
    `;

    const values = [
        data?.brandName,
        data?.ourSchoolDescription,
        data?.aboutUs,
        data?.aboutUsDescription,
        data?.ourMitionDescription,
        data?.director,
        data?.directorQualification,
        data?.directorDescription,
        data?.academictitle,
        data?.academicDiscription
    ];
 

    if (data?.ourSchoolImage) {
        query += `, ourSchoolImage = ?`;
        values.push(data.ourSchoolImage);
    }

    if (data?.ourMitionImage) {
        query += `, ourMitionImage = ?`;
        values.push(data.ourMitionImage);
    }

    if (data?.directorImage) {
        query += `, directorImage = ?`;
        values.push(data.directorImage);
    }

    if (data?.logo) {
        query += `, logo = ?`;
        values.push(data.logo);
    }

    query += ` WHERE id = ?`;
    values.push(data?.id);

    return await promisify_connection(query, values);
};


exports.deleteBrandData = async (id) => {
    const query = `DELETE FROM brand_data WHERE id = ?`;
    return await promisify_connection(query, [id]);
};