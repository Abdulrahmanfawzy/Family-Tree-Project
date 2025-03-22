import React from "react";
import signupImg from "/Signup.svg";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();
  const initialValues = {
    email: "",
    password: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Email is not valid")
      .required("Email is required"),
    password: Yup.string()
      .matches(
        new RegExp("^(?=.*[A-Z])(?=.*[0-9])(?=.*[~!@#$%^&*()]).{8,}$"),
        "Password must have at least one Number, one special Character , one uppercase letter and count of characters 8 or more"
      )
      .required("Password is required"),
  });

  const loginSendData = async (values) => {
    try {      
      const { data } = await axios.post(
        `${import.meta.env.VITE_Base_URL}/login`,
        values
      );
      
      toast.success(data.data);
      window.localStorage.setItem("familyToken" , data.token);
      if(data?.token){
        navigate("/");
      }
    } catch (error) {
      console.log(error);
      if(error?.response.data.error){
        toast.error(error?.response?.data?.error);
      }else{
        toast.error(error.message);
      }
      
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      loginSendData(values)
    },
  });

  return (
    <div className="md:h-[100vh] my-10 sm:my-0 lg:flex lg:items-center lg:justify-around w-[90%] mx-auto">
      <div className="lg:w-[40%] sm:w-[50%] sm:mx-auto">
        <img src={signupImg} className="w-full" alt="signup image" />
      </div>
      <div className="w-[100%] lg:w-[55%] sm:mx-auto sm:w-[70%]">
        <form onSubmit={formik.handleSubmit}>
          <h2 className="text-3xl mb-10 uppercase font-semibold text-center">
            Login
          </h2>

          <div className="mb-5 relative">
            <label
              htmlFor=""
              className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm"
            >
              Email
            </label>
            <input
              type="email"
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
              name="email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
            />
            {formik.errors.email && formik.touched.email ? (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.email}
              </div>
            ) : (
              ""
            )}
          </div>
          <div className="mb-5 relative">
            <label
              htmlFor=""
              className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm"
            >
              Password
            </label>
            <input
              type="password"
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
              name="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
            />
            {formik.errors.password && formik.touched.password ? (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.password}
              </div>
            ) : (
              ""
            )}
          </div>

          <section className="mt-[-10px] mb-2 text-[12px] font-semibold">
            <Link
              className="text-[#7144F1] font-semibold"
              to={"/forgetpassword"}
            >
              Forget Password
            </Link>
          </section>

          <button className="py-3 bg-black cursor-pointer text-white font-semibold block w-full rounded-[5px] text-sm">
            Login
          </button>
          <section className="mt-3 text-gray-500 text-sm font-semibold">
            Don't have an account?{" "}
            <Link className="text-[#7144F1] font-semibold" to={"/signup"}>
              Signup
            </Link>
          </section>
        </form>
      </div>
    </div>
  );
}
