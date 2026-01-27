// import axios from "axios";
// import React, { useState } from "react";
// import { BsRocketFill } from "react-icons/bs";
// import { Link, useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";

// const Register = () => {
//   const [formdata, setFormData] = useState({
//     fullname: "",
//     email: "",
//     password: "",
//     conformpassword: "",
//   });
//   const navigate = useNavigate();
//   const { fullname, email, password, conformpassword } = formdata;

//   const handleInput = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formdata, [name]: value });
//   };

//   const handelForm = async (e) => {
//     e.preventDefault();

//     if (password !== conformpassword) {
//       toast.error("Password is not matching", { position: "top-center" });
//       return;
//     }

//     const finaldata = {
//       fullname,
//       email,
//       password,
//     };
//     // logic to register the data
//     try {
//       const result = await axios.post("http://localhost:8080/register", finaldata);
//       console.log(result)
//       toast.success("Registeration success", { position: "top-right" });
//       setFormData({
//         fullname: "",
//         email: "",
//         password: "",
//         conformpassword: "",
//       });
//       navigate("/login");
//     } catch (error) {
//       console.log(error.message);
//     }
//   };

//   return (
//   <div className="w-full h-[89vh] flex items-center justify-center bg-slate-400">
   
      

//      <div className="w-[400px] ">
  
//       <div className="text-center  ">
//         <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
//         <p className="text-gray-800 mt-2">Sign up to get started</p>
//       </div>

//       <form className="space-y-5" onSubmit={handelForm}>
       
//         <div>
//           <label className=" block text-sm font-medium text-gray-900 mb-1">
//             Full Name
//           </label>
//           <input
//             type="text"
//             onChange={handleInput}
//             name="fullname"
//             value={fullname}
//             placeholder="Enter your full name"
//             className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
//           />
//         </div>

      
//         <div>
//           <label className="block text-sm font-medium text-gray-900 mb-1">
//             Email
//           </label>
//           <input
//             type="email"
//             name="email"
//             value={email}
//             onChange={handleInput}
//             placeholder="Enter your email"
//             className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Password
//           </label>
//           <input
//             type="password"
//             name="password"
//             value={password}
//             onChange={handleInput}
//             placeholder="Create a password"
//             className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
//           />
//         </div>

      
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Confirm Password
//           </label>
//           <input
//             type="password"
//             name="conformpassword"
//             value={conformpassword}
//             onChange={handleInput}
//             placeholder="Confirm your password"
//             className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
//           />
//         </div>

      
//         <button className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition">
//           Register
//         </button>
//       </form>

      
//       <p className="text-center text-sm text-gray-800 mt-8">
//         Already have an account?{" "}
//         <Link
//           to="/login"
//           className="text-indigo-600 font-medium hover:underline"
//         >
//           Login
//         </Link>
//       </p>
//    </div>
//   </div>
//   );
// };

// export default Register;

















import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Register = () => {
  const [formdata, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    conformpassword: "",
  });

  const navigate = useNavigate();
  const { fullname, email, password, conformpassword } = formdata;

  // handle input
  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formdata, [name]: value });
  };

  // handle form submit
  const handelForm = async (e) => {
    e.preventDefault();

    // validation
    if (!fullname || !email || !password || !conformpassword) {
      toast.error("All fields are required", { position: "top-center" });
      return;
    }

    if (password !== conformpassword) {
      toast.error("Password is not matching", { position: "top-center" });
      return;
    }

    const finaldata = {
      fullname,
      email,
      password,
    };

    try {
      const response = await axios.post(
        "http://localhost:8080/register",
        finaldata,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // success
      toast.success("Registration successful", {
        position: "top-right",
      });

      setFormData({
        fullname: "",
        email: "",
        password: "",
        conformpassword: "",
      });

      navigate("/login");
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message || "Registration failed",
        { position: "top-center" }
      );
    }
  };

  return (
    <div className="w-full h-[89vh] flex items-center justify-center bg-slate-300">
      <div className="w-[400px] bg-white p-6 rounded-lg shadow-md">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900">
            Create Account
          </h2>
          <p className="text-gray-600 mt-2">
            Sign up to get started
          </p>
        </div>

        <form className="space-y-5" onSubmit={handelForm}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="fullname"
              value={fullname}
              onChange={handleInput}
              placeholder="Enter your full name"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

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
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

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
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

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
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
          >
            Register
          </button>
        </form>

        <p className="text-center text-sm text-gray-700 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-600 font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
