const fs = require("fs");

const getStudents = (req, res) => {
  const stuData = JSON.parse(fs.readFileSync("./students.json", "utf-8")) || [];
  try {
    if (stuData.length === 0) {
      res.status(404).json({
        success: false,
        error: "Data Not Found!",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "Student Data List got successfully..!",
      data: stuData,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      data: null,
      error: error.message || "Error form Server Side..!",
    });
  }
};

const postStudent = (req, res) => {
  try {
    const stuData =
      JSON.parse(fs.readFileSync("./students.json", "utf-8")) || [];
    const { student_id, name, age, gender, email } = req.body;
    const isExist = stuData.findIndex((item) => item.student_id === student_id);
    if (isExist >= 0) {
      res.status(400).json({
        success: false,
        error: "Student Exists with same student_id..!",
        data: null,
      });
    } else if (
      student_id === "" ||
      name === "" ||
      age === "" ||
      gender === "" ||
      email === ""
    ) {
      res.status(400).json({
        success: false,
        error: "Data is Missing...!",
        data: null,
      });
    } else {
      stuData.push({ student_id, name, age, gender, email });
      fs.writeFileSync("./students.json", JSON.stringify(stuData));
      res.status(200).json({
        success: true,
        message: "Student Data Posted Successfully..!",
        data: stuData,
      });
    }
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message || "Error from server Side..!",
      data: null,
    });
  }
};

const putStudent = (req, res) => {
  try {
    const stuData =
      JSON.parse(fs.readFileSync("./students.json", "utf-8")) || [];
    const { student_id, name, email, age, gender } = req.body;
    if (!student_id || !name || !email || !age || !gender) {
      res.status(404).json({
        success: false,
        error: "Data is Missing..!",
        data: null,
      });
      return;
    }
    const findIdx = stuData.findIndex((item) => item.student_id === student_id);
    stuData.splice(findIdx, 1, { student_id, name, age, email, gender });
    fs.writeFileSync("./students.json", JSON.stringify(stuData));
    res.status(200).json({
      success: true,
      message: "Student Data Updated Successfully..!",
      data: stuData,
    });
  } catch (error) {
    res.status(400).json({
      success: true,
      error: error.message || "Error from server side...!",
      data: null,
    });
  }
};

const deleteStudent = (req, res) => {
  try {
    const stuData =
      JSON.parse(fs.readFileSync("./students.json", "utf-8")) || [];
    const { student_id } = req.body;
    if (!student_id) {
      res.status(404).json({
        success: false,
        error: "Data is Missing..!",
        data: null,
      });
    } else {
      const idx = stuData.findIndex((item) => item.student_id === student_id);
      stuData.splice(idx, 1);
      fs.writeFileSync("./students.json", JSON.stringify(stuData));
      res.status(200).json({
        success: true,
        message: "Student Data deleted Successfully..!",
        data: stuData,
      });
    }
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message || "Error form server side...!",
      data: null,
    });
  }
};

module.exports = {
  getStudents,
  deleteStudent,
  postStudent,
  putStudent,
};
