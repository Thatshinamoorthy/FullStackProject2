import axios from "axios";

const getStudentsData = async () => {
  try {
    const stuData = await axios.get(
      "http://localhost:5000/students/get-students"
    );
    console.log(stuData?.data)
    return stuData?.data || {}
  } catch (error) {
    console.log(error.message);
    const errorMsg = error?.response?.data?.error || "Error Occured..!"
    return {error:errorMsg}
  }
};

const postStudentData = async (data)=>{
    try {
        const res = await axios.post("http://localhost:5000/students/post-student",data);
        console.log(res?.data);
        return res?.data || {}
    } catch (error) {
        const errorMsg = error?.response?.data?.error || "Error Occured..!"
        return {error:errorMsg}
    }
}

const putStudentData = async (data)=>{
    try {
        const res = await axios.put("http://localhost:5000/students/put-student",data);
        console.log(res?.data);
        return res?.data || {}
    } catch (error) {
        const errorMsg = error?.response?.data?.error || "Error Occured..!"
        return {error:errorMsg}
    }
}

const deleteStudentData = async (del)=>{
      try {
        const res = await axios.delete("http://localhost:5000/students/delete-student",{data:del});
        console.log(res?.data);
        return res?.data || {}
    } catch (error) {
        const errorMsg = error?.response?.data?.error || "Error Occured..!"
        return {error:errorMsg}
    }
}

export {getStudentsData,postStudentData,putStudentData,deleteStudentData};