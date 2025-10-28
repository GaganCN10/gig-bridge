
const Student = require('../models/Student');
const Employer = require('../models/Employer');
const bcrypt = require('bcrypt');

exports.signin = async (req, res) => {
    const { name, email, password, role } = req.body;
    try {
        if (role === 'employer') {
            const existing = await Employer.findOne({ email });
            if (existing) return res.status(400).json({ message: "Employer already exists" });

            const hashedPassword = await bcrypt.hash(password, 10);
            const employer = new Employer({ name, email, password: hashedPassword });
            await employer.save();
            return res.status(201).json({ message: "Employer registered" });
        } else {
            const existing = await Student.findOne({ email });
            if (existing) return res.status(400).json({ message: "Student already exists" });

            const hashedPassword = await bcrypt.hash(password, 10);
            const student = new Student({ name, email, password: hashedPassword });
            await student.save();
            return res.status(201).json({ message: "Student registered" });
        }
    } catch (err) {
        return res.status(500).json({ message: "Server error" });
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        let user = await Employer.findOne({ email });
        if (user && await bcrypt.compare(password, user.password)) {
            return res.status(200).json({ message: "Login successful", role: "employer", name: user.name });
        }

        user = await Student.findOne({ email });
        if (user && await bcrypt.compare(password, user.password)) {
            return res.status(200).json({ message: "Login successful", role: "student", name: user.name });
        }

        return res.status(401).json({ message: "Invalid credentials" });
    } catch (err) {
        return res.status(500).json({ message: "Server error" });
    }
};
