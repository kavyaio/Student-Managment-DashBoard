const express = require("express")
const app=express()
app.use(express.static(require('node:path').join(__dirname, 'public')))
app.set("view engine","ejs")            // here we make ejs configure 


app.get("/",(req,res)=>{
    res.render("dashboard",{
        student:students
    })
})
const students = [
  { id: 1, name: "Rahul Sharma", course: "MERN Stack", age: 22, feesPaid: true, marks: 85 },
  { id: 2, name: "Priya Verma", course: "UI/UX Design", age: 21, feesPaid: false, marks: 45 },
  { id: 3, name: "Aman Gupta", course: "MERN Stack", age: 24, feesPaid: true, marks: 32 },

  // Taarak Mehta Ka Ooltah Chashmah
  { id: 4, name: "Jethalal Gada", course: "Full Stack", age: 25, feesPaid: true, marks: 78 },
  { id: 5, name: "Daya Gada", course: "UI/UX Design", age: 22, feesPaid: true, marks: 64 },
  { id: 6, name: "Taarak Mehta", course: "Backend Node.js", age: 26, feesPaid: true, marks: 91 },
  { id: 7, name: "Babita Iyer", course: "Frontend React", age: 21, feesPaid: false, marks: 72 },
  { id: 8, name: "Tapu Gada", course: "MERN Stack", age: 19, feesPaid: true, marks: 55 },
  { id: 9, name: "Bhide Master", course: "Database Systems", age: 27, feesPaid: true, marks: 95 },

  // Harry Potter
  { id: 10, name: "Harry Potter", course: "MERN Stack", age: 20, feesPaid: true, marks: 82 },
  { id: 11, name: "Hermione Granger", course: "AI & Data Science", age: 20, feesPaid: true, marks: 99 },
  { id: 12, name: "Ron Weasley", course: "UI/UX Design", age: 21, feesPaid: false, marks: 49 },
  { id: 13, name: "Luna Lovegood", course: "Creative Coding", age: 19, feesPaid: true, marks: 76 },
  { id: 14, name: "Draco Malfoy", course: "Cloud & DevOps", age: 21, feesPaid: true, marks: 84 },
  { id: 15, name: "Neville Longbottom", course: "QA Testing", age: 20, feesPaid: false, marks: 61 }
];

app.get("/students",(req,res)=>{
    
    res.render("student",{
        student:students
    })
})
app.get("/students/:id", (req, res) => {
const studentId = Number(req.params.id); 
    const foundStudent = students.find(s => s.id === studentId);

    if (!foundStudent) {
        return res.status(404).send('Student not found');
    }
    res.render("student-details", { s: foundStudent });
});




app.listen(3000,()=>{
    console.log("server running on 3000");
    
})