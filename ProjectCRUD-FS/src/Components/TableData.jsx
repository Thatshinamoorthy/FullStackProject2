import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import EditDocumentIcon from "@mui/icons-material/EditDocument";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import IconButton from "@mui/material/IconButton";

const TableData = ({tableData,handleDelete,handleEdit}) => {

  return (
    <div className="flex justify-center">
      <div className="w-[90%] max-h-[400px] overflow-x-auto overflow-y-auto bg-white rounded-xl shadow-2xl">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Student ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Age</TableCell>
              <TableCell>Gender</TableCell>
              <TableCell align="center">Operations</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tableData?.map((val, idx) => (
              <TableRow key={idx}>
                <TableCell>{val?.student_id || ""}</TableCell>
                <TableCell>{val?.name || ""}</TableCell>
                <TableCell>{val?.email || ""}</TableCell>
                <TableCell>{val?.age || ""}</TableCell>
                <TableCell>{val?.gender || ""}</TableCell>
                <TableCell>
                  <div className="flex justify-around">
                    <IconButton onClick={()=>{handleEdit(val)}}>
                      <EditDocumentIcon color="success" />
                    </IconButton>
                    <IconButton onClick={()=>handleDelete({student_id:val?.student_id||""})}>
                      <DeleteOutlineIcon color="error"/>
                    </IconButton>
                  </div>
                </TableCell>
              </TableRow>
            )) || []}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default TableData;
