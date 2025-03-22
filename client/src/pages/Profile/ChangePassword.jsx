import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { toast } from "react-toastify";


export default function ChangePassword() {
  
  
  const initialValues = {
    password: "",
    newPassword: "",
  };
  const validationSchema = Yup.object({
    password: Yup.string()
      .matches(
        new RegExp("^(?=.*[A-Z])(?=.*[!@#$%^&*()_+}{|/~`-])(?=.*[0-9]).{8,}$"),
        "password must have at least one uppercase, one digit and one special character"
      )
      .required("Old password is required"),
      newPassword: Yup.string()
      .matches(
        new RegExp("^(?=.*[A-Z])(?=.*[!@#$%^&*()_+}{|/~`-])(?=.*[0-9]).{8,}$"),
        "password must have at least one uppercase, one digit and one special character"
      )
      .required("New password is required"),
  });

  async function sendPassword(values) {
    
    try {
      const {data} = await axios.patch(
        `${import.meta.env.VITE_Base_URL}/profile/changePassword`,
        values,
        {
          headers: {
            authorization: `Bearer ${localStorage.getItem("familyToken")}`
          },
        }
      );
      console.log(data);
      
      toast.success(data.data)
    } catch (error) {
      toast.error(error.message)
    }
  }

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: sendPassword,
  });

  return (
    <>
      <form className="lg:w-[70%]" onSubmit={formik.handleSubmit}>
        <h2 className="text-xl font-bold mt-10">Change Password</h2>
        <hr className="text-gray-200 mt-2 mb-5" />
        <div className="flex justify-between">
          <div className="w-full mb-5 sm:w-[49%] relative">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              password
            </label>
            <input
              type="password"
              name="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
              />
              {formik.touched.password && formik.errors.password && (
                <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                  {formik.errors.password}
                </div>
              )}
          </div>
          <div className="w-full mb-5 sm:w-[49%] relative">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              new password
            </label>
            <input
              type="password"
              name="newPassword"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.newPassword}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
              />
              {formik.touched.newPassword && formik.errors.newPassword && (
                <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                  {formik.errors.newPassword}
                </div>
              )}
          </div>
        </div>
      
        <button type="submit" className="block mt-6 text-sm cursor-pointer bg-blue-500 text-white py-2 px-7 rounded-3xl">
          Update
        </button>
      </form>
    </>
  );
}
