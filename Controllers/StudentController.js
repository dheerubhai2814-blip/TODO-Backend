const students = require("../Models/Student");
const bcrypt = require("bcryptjs");

exports.register = async (req, res) => {
    const username = req.body.username;
    const email = req.body.email;
    const password = req.body.password;
    try {

        const hashedPassword = await bcrypt.hash(password, 10);
        await students.create({ username, email, password: hashedPassword });
        res.status(201).json({ message: "Student registered successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error registering student", error });
    }
}

exports.getUsers = async (req, res) => {
    try {
        const allStudents = await students.find();
        res.status(200).json(allStudents);
    } catch (error) {
        res.status(500).json({ message: "Error fetching students", error });
    }
}

exports.deleteUser = async (req, res) => {
    try {
        await students.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Student deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting student", error });
    }
}


exports.updateUser = async (req, res) => {
    try {
        await students.findByIdAndUpdate(req.params.id, req.body);
        res.status(200).json({ message: "Student updated successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error updating student", error });
    }
}

exports.login = async (req, res) => {
    try {
        const user = await students.findOne({ email: req.body.email });

        if (!user) {
            return res.status(401).json({ message: "Invalid Crendentials" });
        }
        res.send(user);
    }
    catch (err) {
        res.status(500).json({ message: "Error to login", err });
    }
}