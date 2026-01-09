import express, { Request, Response } from "express";
import path from "path";

// 1. Initialize the app variable FIRST
const app = express();
const PORT = 3000;

// 2. Configure EJS and Static Files
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "views"));
app.use(express.static(path.join(__dirname, "..", "public")));

type Student = {
    id: number;
    name: string;
    major: string;
};

const students: Student[] = [
    { id: 1, name: "Alice", major: "Software Engineering" },
    { id: 2, name: "Bob", major: "Data Science" },
    { id: 3, name: "Chen", major: "UX/UI" }
];

// 3. Define Routes 

// Home Route
app.get("/", (req: Request, res: Response) => {
    res.render("index", { title: "Home", activePage: "home" });
});

// Syntax Route
app.get("/syntax", (req: Request, res: Response) => {
    const topics = ["<%= %> output", "<% if %>", "<% forEach %>", "partials"];
    res.render("syntax", { 
        title: "EJS Syntax", 
        activePage: "syntax", 
        topics 
    });
});

// 4. Start the Server (Must be at the bottom)
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

app.use(express.static("public"));

app.get("/students", (req: Request, res: Response) => {
    res.render("students", { title: "Students", activePage: "students", students });
});

app.get("/students/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const student = students.find(s => s.id === id);
    res.render("student-detail", { 
        title: "Student Detail", 
        activePage: "students", 
        student 
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});