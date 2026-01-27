import axios from "axios";
import React, { useEffect, useState } from "react";
import { BsRocketFill } from "react-icons/bs";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../customhooks/useAuth";

const UpdateProfile = () => {
  const [formdata, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    conformpassword: "",
  });
  
  const {profileID}=useParams()
  console.log(profileID)
    const fdata=async () => {
        const {data}=await axios.get(`http://localhost:3000/users/${profileID}`)
        setFormData({...data,conformpassword:data.password})
    }


  useEffect(()=>{
    fdata()
  },[])


  const navigate = useNavigate();
  const { fullname, email, password, conformpassword } = formdata;

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formdata, [name]: value });
  };

  const handelForm = async (e) => {
    e.preventDefault();

    if (password !== conformpassword) {
      toast.error("Password is not matching", { position: "top-center" });
      return;
    }

    const finaldata = {
      fullname,
      email,
      password,
    };
    // logic to register the data
    try {
      const {data} = await axios.put(`http://localhost:3000/users/${profileID}`, finaldata);
      console.log(data)
      toast.success("Updation success", { position: "top-right" });
      setFormData({
        fullname: "",
        email: "",
        password: "",
        conformpassword: "",
      });

      navigate(`/dashboard/profile/${profileID}`);
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
  <div className="w-full h-[89vh] flex items-center justify-center">
     <div className="w-[400px] ">
    {/* Header */}
      <div className="text-center ">
        <h2 className="text-3xl font-bold text-gray-800">Update Account</h2>
        {/* <p className="text-gray-500 mt-2">Sign up to get started</p> */}
      </div>

      {/* Form */}
      <form className="space-y-5" onSubmit={handelForm}>
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
            type="text"
            onChange={handleInput}
            name="fullname"
            value={fullname}
            placeholder="Enter your full name"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={handleInput}
            placeholder="Enter your email"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={password}
            onChange={handleInput}
            placeholder="Create a password"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Confirm Password
          </label>
          <input
            type="password"
            name="conformpassword"
            value={conformpassword}
            onChange={handleInput}
            placeholder="Confirm your password"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Button */}
        <button className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition">
          Update 
        </button>
      </form>

      
   </div>
  </div>
  );
};

export default UpdateProfile;
