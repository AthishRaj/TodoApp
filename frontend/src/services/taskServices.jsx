import axios from "axios";

const api = 'http://localhost:3000/'

export const deleteTask = async (id)=>{
  try {
    await axios.delete(`${api}todo/${id}`)  
  } catch (error) {
    console.log(error.message)
  }
  
}

export const addTask = async (data) =>{
  try {
    await axios.post(`${api}todo`,data)  
  } catch (error) {
    console.log(error.message)
  }
  
}

export const updateTask = async (id,data) =>{
  try {
    // console.log(data)
    await axios.put(`${api}todo/${id}`,data)  
  } catch (error) {
    console.log(error.message)
  }
  
}

export const addUser = async (data)=>{
  try {
    await axios.post(`${api}user/register`,data)
  } catch (error) {
    res.status(500).json({message:error.message})
  }
}

export const logUser = async (data) => {
  try {
    const res = await axios.post(`${api}user/login`,data)
    return(res.data)
  } catch (error) {
    if(error.response){
      return(error.response.data)
    }
    throw error;
  }
}