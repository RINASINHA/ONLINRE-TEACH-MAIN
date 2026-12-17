
const express = require("express");
const router = express.Router();
const db = require("./dbservice.js");

// ADD COURSE
router.post("/add", async (req, res) => {
    const c_id = Number(req.body.c_id);
    const c_name = typeof req.body.c_name === "string"
        ? req.body.c_name.trim()
        : "";

    if (!Number.isSafeInteger(c_id) || c_id <= 0) {
        return res.status(400).json({
            ok: false,
            msg: "Course ID is required"
        });
    }

    if (!c_name) {
        return res.status(400).json({
            ok: false,
            msg: "Course Name is required"
        });
    }

    try {
        await db.execute(
            "CALL sp_add_course(?, ?)",
            [c_id, c_name]
        );

        return res.status(201).json({
            ok: true,
            msg: "Course added successfully"
        });

    } catch (error) {
        console.error("ADD COURSE ERROR", error);

        return res.status(500).json({
            ok: false,
            msg: error.message
        });
    }
});

// GET ALL COURSES
const getAllCourse = async (req, res) => {
    try {
        const [rows] = await db.execute(
            "CALL sp_getall_course()"
        );

        return res.json(rows[0]);

    } catch (error) {
        console.error("GET COURSE ERROR", error);

        return res.status(500).json({
            ok: false,
            msg: error.message
        });
    }
};

// GET ROUTE
router.get("/getall", getAllCourse);

// EXPORT ROUTER
module.exports = router;
