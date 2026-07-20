import express from "express";
import { 
    getStudents,
    getStudentById,
    addStudent,
    updateStudent,
    deleteStudent 
} from "../controllers/studentController.js";

//router object
const router = express.Router();
//GET all the students
router.get("/",getStudents);
//router.get("/",getStudents);

//getStudent By ID
router.get("/:id",getStudentById);
//POST adding a student
router.post("/",addStudent);
//PUT updating a student
router.put("/:id",updateStudent);

//Delete deleting a student
router.delete("/:id",deleteStudent); 


export default router;