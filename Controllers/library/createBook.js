import db from '../../Config/db.js';

export const createbook =  (req,res) => {
    const {category,title} = req.body;
    const sql= "INSERT INTO books (category,title) VALUES (?,?)";
     db.query(sql, [category,title], (err,result) => {
        if(err){
            console.error("Error in inserting books:",err);
            res.status(500).send("Error in inserting books");
        } else {
            res.status(200).send("Books added successfully");
        }
     });
};