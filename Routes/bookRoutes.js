import express from "express";
import { getallbook } from '../Controllers/library/getBook.js';
import { getbook } from "../Controllers/library/getbookbyid.js";
import { updatebook } from "../Controllers/library/updateBook.js";
import { createbook } from "../Controllers/library/createBook.js";
import { deletebook } from "../Controllers/library/deleteBook.js";

const bookRoutes = express.Router();

bookRoutes.get("/getbook", getallbook);
bookRoutes.get("/books/:id",getbook);
bookRoutes.put("/updatebook/:id",updatebook);
bookRoutes.post("/addbook",createbook);
bookRoutes.delete("/deletebook/:id",deletebook);

export default bookRoutes; 