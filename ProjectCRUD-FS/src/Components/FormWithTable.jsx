import React, { useState, useEffect } from "react";
import Form from "./Form.jsx";
import TableData from "./TableData.jsx";
import {
  putStudentData,
  postStudentData,
  getStudentsData,
  deleteStudentData,
} from "../API/apiCalls.js";
import Alert from "@mui/material/Alert";

const FormWithTable = () => {
  const [stuData, setStuData] = useState({
    student_id: "",
    name: "",
    email: "",
    age: "",
    gender: "",
  });
  const [tableData, setTableData] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [validForm, setValidForm] = useState({});
  const formError = {};

  const formValidation = () => {
    let flag = true;
    if (stuData.student_id.trim().length===0) {
      formError.student_id = "Please Enter Student Id..!";
      flag = false;
    }
    if (stuData.name.trim().length===0) {
      formError.name = "Please Enter Name..!";
      flag = false;
    }
    if (stuData.email.trim().length===0) {
      formError.email = "Please Enter Email..!";
      flag = false;
    }
    if (stuData.age.trim().length===0) {
      formError.age = "Please Enter Age..!";
      flag = false;
    }
    if (stuData.gender.trim().length===0) {
      formError.gender = "Please Enter Gender..!";
      flag = false;
    }
    if(stuData.age.trim()>100){
      formError.age = "Invalid Age..!";
      flag = false;
    }
    setValidForm(formError);
    return flag
  };

  const showTempMsg = (setter, message) => {
    setter(message);
    setTimeout(() => setter(""), 3000);
  };

  const studentData = () => {
    return {
      student_id: stuData?.student_id?.trim() || "",
      name: stuData?.name?.trim() || "",
      email: stuData?.email?.trim() || "",
      age: stuData?.age?.trim() || "",
      gender: stuData?.gender?.trim() || "",
    };
  };

  const handleEdit = (data) => {
    setStuData({
      student_id: data?.student_id || "",
      name: data?.name || "",
      email: data?.email || "",
      age: data?.age || "",
      gender: data?.gender || "",
    });
    setIsEdit(true);
  };

  const fetchData = async () => {
    const { data } = await getStudentsData();
    setTableData(data.reverse());
  };

  const handlePost = async () => {
    const Flag = formValidation();
    if (!Flag) {
      showTempMsg(setError, "Please Fill all Fields..!");
      return;
    }
    const res = await postStudentData(studentData());
    console.log(res);
    if (res.error) {
      showTempMsg(setError, res.error);
      return;
    }
    await fetchData();
    setStuData({ student_id: "", name: "", email: "", age: "", gender: "" });
    showTempMsg(setMessage, res.message);
  };

  const handlePut = async () => {
    const res = await putStudentData(studentData());
    console.log(res);
    if (res.error) {
      showTempMsg(setError, res.error);
      return;
    }
    await fetchData();
    setStuData({ student_id: "", name: "", email: "", age: "", gender: "" });
    setIsEdit(false);
    showTempMsg(setMessage, res.message);
  };

  const handleDelete = async (del) => {
    const res = await deleteStudentData(del);
    console.log(res);
    if (res.error) {
      showTempMsg(setError, res.error);
      return;
    }
    await fetchData();
    setStuData({ student_id: "", name: "", email: "", age: "", gender: "" });
    showTempMsg(setMessage, res.message);
  };

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <>
      {message && (
        <Alert
          severity="success"
          variant="filled"
          sx={{
            position: "fixed",
            top: 20,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
            minWidth: "70%",
            maxWidth: 600,
          }}
        >
          {message}
        </Alert>
      )}
      {error && (
        <Alert
          severity="error"
          variant="filled"
          sx={{
            position: "fixed",
            top: 20,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
            minWidth: "70%",
            maxWidth: 600,
          }}
        >
          {error}
        </Alert>
      )}
      <div className="bg-gray-100 min-h-[100vh] py-7 flex flex-col gap-10">
        <Form
          stuData={stuData}
          setStuData={setStuData}
          post={handlePost}
          isEdit={isEdit}
          put={handlePut}
          setIsEdit={setIsEdit}
          validForm={validForm}
        />
        <TableData
          tableData={tableData}
          setTableData={setTableData}
          fetchData={fetchData}
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        />
      </div>
    </>
  );
};

export default FormWithTable;
