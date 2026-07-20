import Student from "../models/Student.js";
export async function getStudents(req,res){
   try{
    const students = await Student.find();
    res.status(200).json({
        success:true,
        students
    })

   } catch(error){
    res.status(500).json({
        success:false,
        message:error.message
    })
   }

};
export async function getStudentById(req,res){
   try{
    const student = await Student.findById(req.params.id);
    //if student is not found
     if(!student){
        return res.status(404).json({
            success:false,
            message:"Student not Found"
        });
    };
    res.status(200).json({
        success:true,
        student
    })
   }catch(error){
    res.status(500).json({
        success:false,
        message:error.message
    })
   
   }
}   
    
    


//adding a student
export async function addStudent(req,res){
    try{
        //create a new a document in mongodb
        const student = await Student.create(req.body)
        res.status(201).json({
            success:true,
            message:"Student Registered Successfully",
            student
        });
    }
    catch(error){
    res.status(500).json({
        success:false,
        message:"error message",
        student
    });
}
}
//updating a student
export async function updateStudent(req,res){
    try{
    const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new:true,
            runValidators:true

        }
    );
    if(!student){
        return res.status(404).json({
            success:false,
            message:"Student Not Found"
        });
    }
    res.status(200).json({
        success:true,
        message:"Student updated successfully",
        student
    });
}catch(error){
    res.status(500).json({
        success:false,
        message:error.message
    });
}
}    
//delete student logic
//delete student logic
export async function deleteStudent(req, res) {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}