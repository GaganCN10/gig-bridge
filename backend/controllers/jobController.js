
const Job = require('../models/Job');

exports.createJob = async (req, res) => {
    const { title, description, slots } = req.body;
    try {
        const job = new Job({ title, description, slots });
        await job.save();
        return res.status(201).json({ message: "Job created", job });
    } catch (err) {
        return res.status(500).json({ message: "Server error" });
    }
};

exports.getJobs = async (req, res) => {
    try {
        const jobs = await Job.find();
        return res.status(200).json(jobs);
    } catch (err) {
        return res.status(500).json({ message: "Server error" });
    }
};

exports.reactToJob = async (req, res) => {
    const jobId = req.params.id;
    try {
        const job = await Job.findById(jobId);
        if (!job || job.slots <= 0) {
            return res.status(404).json({ message: "Job not available" });
        }
        job.slots -= 1;
        await job.save();
        return res.status(200).json({ message: "Interest recorded", job });
    } catch (err) {
        return res.status(500).json({ message: "Server error" });
    }
};
