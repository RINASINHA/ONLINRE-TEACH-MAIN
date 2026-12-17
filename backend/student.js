const express = require("express");
const router = express.Router();
const db = require("./dbservice.js");

// ADD STUDENT
router.post("/add", async (req, res) => {
    const id = req.body.student_id ?? req.body.id;
    const name = req.body.student_name ?? req.body.name;

    if (!id) {
        return res.json({
            ok: false,
            msg: "ID is required"
        });
    }

    if (!name) {
        return res.json({
            ok: false,
            msg: "Name is required"
        });
    }

    try {
        await db.execute(
            "CALL sp_add_student(?, ?)",
            [id, name]
        );

        res.json({
            ok: true,
            msg: "Student added successfully"
        });
    } catch (error) {
        console.error("ADD STUDENT ERROR", error);

        res.status(500).json({
            ok: false,
            msg: error.message
        });
    }
});

// GET ALL STUDENTS
const getAllStudents = async (req, res) => {
    try {
        const [rows] = await db.execute(
            "CALL sp_getall_student()"
        );

        res.json(rows[0]);
    } catch (error) {
        console.error("GET STUDENT ERROR", error);

        res.status(500).json({
            ok: false,
            msg: error.message
        });
    }
};

router.get("/getall", getAllStudents);
router.post("/getall", getAllStudents);

module.exports = router;
