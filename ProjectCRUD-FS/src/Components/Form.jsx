import React, { useState } from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const Form = ({
  stuData,
  setStuData,
  post,
  isEdit,
  put,
  setIsEdit,
  validForm,
}) => {
  const handleChange = (e) => {
    const { name, value } = e?.target || {};
    setStuData((prev) => {
      return { ...prev, [name]: value };
    });
  };

  return (
    <div className="bg-gray-100 flex justify-center">
      <div className="min-h-[500px] w-[90%] sm:w-[80%] md:w-[60%] lg:w-[50%] bg-white rounded-xl shadow-2xl   ">
        <form
          action={!isEdit ? post : put}
          className=" flex flex-col justify-between items-center h-[100%] p-5"
        >
          <div className="flex flex-col justify-around w-[90%] h-[100%]">
            <TextField
              id="id"
              name="student_id"
              label="Student ID"
              variant="filled"
              type="number"
              value={stuData.student_id}
              onChange={handleChange}
              disabled={isEdit}
              onKeyDown={(e) => {
                const notAllowedKey = ["e", "-", "ArrowUp", "ArrowDown"];
                const allowedKey = [
                  "Backspace",
                  "Enter",
                  "Tab",
                  "Shift",
                  "Delete",
                  "Esc",
                  "ArrowRight",
                  "ArrowLeft",
                ];
                if (notAllowedKey.includes(e.key)) {
                  e.preventDefault();
                }
                if (
                  stuData.student_id.trim().length >= 10 &&
                  !allowedKey.includes(e.key)
                ) {
                  e.preventDefault();
                }
              }}
            />
            <span className="text-[14px] text-red-500">
              {validForm.student_id}
            </span>
            <TextField
              id="name"
              name="name"
              label="Name"
              variant="filled"
              type="text"
              value={stuData.name}
              onChange={handleChange}
              onKeyDown={(e) => {
                const format = /^[a-zA-Z ]$/;
                const allowedKey = [
                  "Backspace",
                  "Enter",
                  "Tab",
                  "Shift",
                  "Delete",
                  "Esc",
                  "ArrowRight",
                  "ArrowLeft",
                ];
                if (allowedKey.includes(e.key)) {
                  return;
                }
                if (stuData.name.trim().length >= 30) {
                  e.preventDefault();
                  return;
                }
                if (!format.test(e.key)) {
                  e.preventDefault();
                }
              }}
            />
            <span className="text-[14px] text-red-500">{validForm.name}</span>
            <TextField
              id="email"
              name="email"
              label="Email"
              variant="filled"
              type="email"
              value={stuData.email}
              onChange={handleChange}
            />
            <span className="text-[14px] text-red-500">{validForm.email}</span>
            <TextField
              id="age"
              name="age"
              label="Age"
              variant="filled"
              type="number"
              value={stuData.age}
              onChange={handleChange}
              onKeyDown={(e) => {
                const notAllowedKey = ["e", "-", "ArrowUp", "ArrowDown"];
                const allowedKey = [
                  "Backspace",
                  "Enter",
                  "Tab",
                  "Shift",
                  "Delete",
                  "Esc",
                  "ArrowRight",
                  "ArrowLeft",
                ];
                if (notAllowedKey.includes(e.key)) {
                  e.preventDefault();
                }
                if (
                  stuData.age.trim().length >= 3 &&
                  !allowedKey.includes(e.key)
                ) {
                  e.preventDefault();
                }
              }}
            />
            <span className="text-[14px] text-red-500">{validForm.age}</span>
            <FormControl fullWidth variant="filled">
              <InputLabel id="gender-select-label">Gender</InputLabel>
              <Select
                labelId="gender-select-label"
                name="gender"
                id="gender"
                value={stuData.gender}
                label="Gender"
                variant="filled"
                onChange={handleChange}
              >
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Others">Others</MenuItem>
              </Select>
            </FormControl>
            <span className="text-[14px] text-red-500">{validForm.gender}</span>
          </div>
          <div className="w-full">
            {!isEdit ? (
              <div className="flex justify-center">
                <Button variant="outlined" type="submit">
                  Submit
                </Button>
              </div>
            ) : (
              <div className="flex justify-evenly">
                <Button variant="outlined" type="submit">
                  update
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => {
                    setStuData({
                      student_id: "",
                      name: "",
                      email: "",
                      age: "",
                      gender: "",
                    });
                    setIsEdit(false);
                  }}
                >
                  cancel
                </Button>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Form;
