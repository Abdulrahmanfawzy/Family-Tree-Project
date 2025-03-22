import React, { useEffect, useState } from "react";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import userImg from "/user.png";



export default function Account() {
  const [hasSiblings, setHasSiblings] = useState(false);
  const [user,setUser] = useState({});
  const [userImage , setUserImage] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const handleSiblingChange = (e) => {
    setHasSiblings(e.target.value === "yes");
  };

  const initialValues = {
    firstName: user.firstName,
    lastName: user.lastName,
    dateOfBirth: "",
    placeOfBirth: "",
    nationality: "",
    address: "",
    phone1: "",
    phone2: "",
    email: user.email,
    facebook: "",
    twitter: "",
    instagram: "",
    linkedin: "",
    youtube: "",
    maritalStatus: "",
    gender: "",
    marriageDate: "",
    children: "",
    father: "",
    mother: "",
    hasSiblings: "no", // Added to schema
    siblings: "",
  };

  const today = new Date();
  const minAge = 18;
  const maxAge = 100;

  const validationSchema = Yup.object({
    firstName: Yup.string()
      .min(3, "Minimum length is 3 characters")
      .max(25, "Maximum length is 25 characters")
      .required("First Name is required"),
    lastName: Yup.string()
      .min(3, "Minimum length is 3 characters")
      .max(25, "Maximum length is 25 characters")
      .required("Last Name is required"),
    dateOfBirth: Yup.date()
      .max(
        new Date(
          today.getFullYear() - minAge,
          today.getMonth(),
          today.getDate()
        ),
        `You must be at least ${minAge} years old`
      )
      .min(
        new Date(
          today.getFullYear() - maxAge,
          today.getMonth(),
          today.getDate()
        ),
        `Age must be less than ${maxAge} years`
      )
      .required("Date of Birth is required"),
    placeOfBirth: Yup.string()
      .min(3, "Minimum length is 3 characters")
      .max(50, "Maximum length is 50 characters")
      .required("Place of Birth is required"),
    nationality: Yup.string().required("Nationality is required"),
    address: Yup.string()
      .min(5, "Minimum length is 5 characters")
      .max(100, "Maximum length is 100 characters")
      .required("Address is required"),
    phone1: Yup.string()
      .matches(
        /^(01[0125][0-9]{8}|\+?[1-9][0-9]{7,14})$/,
        "Phone must be a valid Egyptian or international number"
      )
      .required("Phone is required"),
    phone2: Yup.string()
      .matches(
        /^(01[0125][0-9]{8}|\+?[1-9][0-9]{7,14})$/,
        "Phone must be a valid Egyptian or international number"
      )
      .nullable(),
    gender: Yup.string()
      .nullable(),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    facebook: Yup.string()
      .matches(
        /^(https?:\/\/)?(www\.)?facebook\.com\/[A-Za-z0-9_.-]+\/?$/,
        "Enter a valid Facebook profile URL"
      )
      .nullable(),
    twitter: Yup.string()
      .matches(
        /^(https?:\/\/)?(www\.)?twitter\.com\/[A-Za-z0-9_]+\/?$/,
        "Enter a valid Twitter profile URL"
      )
      .nullable(),
    instagram: Yup.string()
      .matches(
        /^(https?:\/\/)?(www\.)?instagram\.com\/[A-Za-z0-9_.-]+\/?$/,
        "Enter a valid Instagram profile URL"
      )
      .nullable(),
    linkedin: Yup.string()
      .matches(
        /^(https?:\/\/)?(www\.)?linkedin\.com\/in\/[A-Za-z0-9-]+\/?$/,
        "Enter a valid LinkedIn profile URL"
      )
      .nullable(),
    youtube: Yup.string()
      .matches(
        /^(https?:\/\/)?(www\.)?youtube\.com\/(channel|c|user)\/[A-Za-z0-9_-]+\/?$/,
        "Enter a valid YouTube profile URL"
      )
      .nullable(),
    maritalStatus: Yup.string()
      .oneOf(["single", "married", "divorced"], "Invalid marital status")
      .required("Marital Status is required"),
    marriageDate: Yup.date().when("maritalStatus", {
      is: "married",
      then: () =>
        Yup.date()
          .max(today, "Marriage date cannot be in the future")
          .required("Marriage date is required"),
      otherwise: () => Yup.date().nullable(),
    }),
    children: Yup.string().when("maritalStatus", {
      is: "married",
      then: () =>
        Yup.string()
          .min(1, "Please enter children information")
          .required("Children information is required"),
      otherwise: () => Yup.string().nullable(),
    }),
    father: Yup.string()
      .min(3, "Minimum length is 3 characters")
      .max(50, "Maximum length is 50 characters")
      .required("Father's name is required"),
    mother: Yup.string()
      .min(3, "Minimum length is 3 characters")
      .max(50, "Maximum length is 50 characters")
      .required("Mother's name is required"),
    hasSiblings: Yup.string()
      .oneOf(["yes", "no"], "Invalid selection")
      .required("Please specify if you have siblings"),
    siblings: Yup.string().when("hasSiblings", {
      is: "yes",
      then: () =>
        Yup.string()
          .min(3, "Minimum length is 3 characters")
          .required("Siblings information is required"),
      otherwise: () => Yup.string().nullable(),
    }),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: saveData,
  });

  async function getUser() {
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_Base_URL}/profile/account`, {
        headers: {
          authorization: `Bearer ${localStorage.getItem("familyToken")}`,
        },
      });
      console.log(data);
      setUserImage(data.data.profileImage)
      setUser(data?.data);
    } catch (err) {
      console.error("Error updating profile:", err.message);
    }
  }

  useEffect(()=>{
    getUser();
  }, []);


  useEffect(() => {
    if (user) {
      formik.setValues({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        dateOfBirth: user.dateOfBirth || "",
        placeOfBirth: user.placeOfBirth || "",
        nationality: user.nationality || "",
        address: user.address || "",
        phone1: user.phone1 || "",
        phone2: user.phone2 || "",
        email: user.email || "",
        facebook: user.facebook || "",
        twitter: user.twitter || "",
        instagram: user.instagram || "",
        linkedin: user.linkedin || "",
        youtube: user.youtube || "",
        maritalStatus: user.maritalStatus || "",
        gender: user.gender || "",
        marriageDate: user.marriageDate || "",
        children: user.children || "",
        father: user.father || "",
        mother: user.mother || "",
        hasSiblings: user.hasSiblings || "no",
        siblings: user.siblings || "",
      });
    }
  }, [user]);

  function removeEmptyFields(values) {
    console.log(values);
    
    return Object.fromEntries(
      Object.entries(values).filter(([_, value]) => value !== "" && value !== null)
    );
  }
  
  async function saveData(values) {
    console.log(values);
    
    try {
      if(userImage != null){
        values.profileImage = userImage;
        const filteredValues = removeEmptyFields(values);
        const { data } = await axios.put(`${import.meta.env.VITE_Base_URL}/profile/account`, filteredValues, {
          headers: {
            authorization: `Bearer ${localStorage.getItem("familyToken")}`,
          },
        });
        toast.success("Your profile is updated successfully");
        console.log("Profile updated successfully:", data);
      }
      
    } catch (err) {
      console.error("Error updating profile:", err.message);
    }
  }

  const isMarried = formik.values.maritalStatus === "married";

  const handleImageUpload = async (e)=>{
      setLoading(true);
      const formData = new FormData();
      if(!e.target.files[0]){
        console.log("No image selected");
        setLoading(false);
        return 
      }
  
      formData.append("image" , e.target.files[0]);
  
      const result = await axios.post(`${import.meta.env.VITE_Base_URL}/uploadImage`, formData , {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      })
      setUserImage(result.data.url);
      setLoading(false);
    }

  return (
    <div className="lg:w-[70%] mx-auto">
      
      {loading &&
        <div className="overlay bg-[rgba(0,0,0,.5)] fixed z-151 inset-0 flex items-center justify-center text-white">
          Loading...
      </div>}

      <form onSubmit={formik.handleSubmit}>
        <div className="relative mb-7 mx-auto w-40 h-40 rounded-full overflow-hidden">
          <input
            type="file"
            accept="image/*"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            id="fileInput"
            onChange={handleImageUpload}
          />
          <label
            htmlFor="fileInput"
            className="w-full h-full flex items-center justify-center bg-[#EADDFF] cursor-pointer hover:bg-gray-200"
          >
            {userImage ? (
              <img className="w-[100%] absolute top-0 left-1/2 transform -translate-x-1/2 object-cover" src={userImage} alt="Profile" />
            ) : (
              <img className="w-[80%] bottom-0 absolute object-fit" src={userImg} alt="Profile" />
            )}
          </label>
        </div>

        <h2 className="text-xl font-bold mb-2">Profile Details</h2>
        <hr className="text-gray-200 mb-5" />

        <div className="flex justify-between flex-wrap mb-5">
          <div className="w-full mb-5 sm:w-[49%] relative">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.firstName}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
            />
            {formik.touched.firstName && formik.errors.firstName && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.firstName}
              </div>
            )}
          </div>
          <div className="w-full mb-5 sm:w-[49%] relative">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              Last Name
            </label>
            <input
              type="text"
              name="lastName"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.lastName}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
            />
            {formik.touched.lastName && formik.errors.lastName && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.lastName}
              </div>
            )}
          </div>
          <div className="w-full mb-5 sm:w-[49%] relative">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              Date of Birth
            </label>
            <input
              type="date"
              name="dateOfBirth"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.dateOfBirth}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
            />
            {formik.touched.dateOfBirth && formik.errors.dateOfBirth && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.dateOfBirth}
              </div>
            )}
          </div>
          <div className="w-full mb-5 sm:w-[49%] relative">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              Place of Birth
            </label>
            <input
              type="text"
              name="placeOfBirth"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.placeOfBirth}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
            />
            {formik.touched.placeOfBirth && formik.errors.placeOfBirth && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.placeOfBirth}
              </div>
            )}
          </div>
          <div className="w-full mb-5 sm:w-[49%] relative">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              Nationality
            </label>
            <select
              name="nationality"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.nationality}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full bg-white"
            >
              <option value="">Select Nationality</option>
              <option value="egyptian">Egyptian</option>
              <option value="saudi">Saudi</option>
              <option value="emirati">Emirati</option>
              <option value="american">American</option>
              <option value="british">British</option>
              <option value="french">French</option>
              <option value="german">German</option>
            </select>
            {formik.touched.nationality && formik.errors.nationality && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.nationality}
              </div>
            )}
          </div>
          <div className="w-full mb-5 sm:w-[49%] relative">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              Address
            </label>
            <input
              type="text"
              name="address"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.address}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
            />
            {formik.touched.address && formik.errors.address && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.address}
              </div>
            )}
          </div>
        </div>

        <h2 className="text-xl font-bold mt-10">Contact Details</h2>
        <hr className="text-gray-200 mt-2 mb-5" />
        <div className="flex justify-between flex-wrap">
          <div className="relative mb-2 w-full sm:w-[32%]">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              Email
            </label>
            <input
              type="email"
              name="email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
            />
            {formik.touched.email && formik.errors.email && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.email}
              </div>
            )}
          </div>
          <div className="relative mb-2 w-full sm:w-[32%]">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              Phone 1
            </label>
            <input
              type="tel"
              name="phone1"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.phone1}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
            />
            {formik.touched.phone1 && formik.errors.phone1 && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.phone1}
              </div>
            )}
          </div>
          <div className="relative mb-2 w-full sm:w-[32%]">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              Phone 2
            </label>
            <input
              type="tel"
              name="phone2"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.phone2}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
            />
            {formik.touched.phone2 && formik.errors.phone2 && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.phone2}
              </div>
            )}
          </div>
        </div>

        <h2 className="text-xl font-bold mt-10">Family Details</h2>
        <hr className="text-gray-200 mt-2 mb-5" />
        <div className="flex justify-between flex-wrap mb-5">
          <div className="relative mb-2 w-full sm:w-[48%]">
            <div>
              <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
                Marital Status
              </label>
              <select
                name="maritalStatus"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.maritalStatus}
                className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full bg-white"
              >
                <option value="">Select Marital Status</option>
                <option value="single">Single</option>
                <option value="married">Married</option>
                <option value="divorced">Divorced</option>
              </select>
              {formik.touched.maritalStatus && formik.errors.maritalStatus && (
                <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                  {formik.errors.maritalStatus}
                </div>
              )}
            </div>
          
          </div>
          <div className="relative mb-2 w-full sm:w-[48%]">
            <div>
              <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
                Gender
              </label>
              <select
                name="gender"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.gender}
                className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full bg-white"
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              {formik.touched.gender && formik.errors.gender && (
                <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                  {formik.errors.gender}
                </div>
              )}
            </div>
          
          </div>
        </div>

        {isMarried && (
          <>
            <div className="relative mb-5">
              <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
                Marriage Date
              </label>
              <input
                type="date"
                name="marriageDate"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.marriageDate}
                max={new Date().toISOString().split("T")[0]}
                className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
              />
              {formik.touched.marriageDate && formik.errors.marriageDate && (
                <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                  {formik.errors.marriageDate}
                </div>
              )}
            </div>
            <div className="relative mb-5">
              <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
                Children
              </label>
              <input
                type="text"
                name="children"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.children}
                className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
              />
              {formik.touched.children && formik.errors.children && (
                <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                  {formik.errors.children}
                </div>
              )}
            </div>
          </>
        )}

        <div className="flex justify-between flex-wrap mb-5">
          <div className="relative mb-2 w-full sm:w-[48%]">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              Father
            </label>
            <input
              type="text"
              name="father"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.father}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
            />
            {formik.touched.father && formik.errors.father && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.father}
              </div>
            )}
          </div>
          <div className="relative mb-2 w-full sm:w-[48%]">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              Mother
            </label>
            <input
              type="text"
              name="mother"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.mother}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
            />
            {formik.touched.mother && formik.errors.mother && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.mother}
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-between flex-wrap mb-5">
          <div className="relative mb-2 w-full sm:w-[48%]">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              Siblings Status
            </label>
            <select
              name="hasSiblings"
              onChange={(e) => {
                formik.handleChange(e);
                handleSiblingChange(e);
              }}
              onBlur={formik.handleBlur}
              value={formik.values.hasSiblings}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full bg-white"
            >
              <option value="no">No</option>
              <option value="yes">Yes</option>
            </select>
            {formik.touched.hasSiblings && formik.errors.hasSiblings && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.hasSiblings}
              </div>
            )}
          </div>
          {hasSiblings && (
            <div className="relative mb-2 w-full sm:w-[48%]">
              <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
                Siblings
              </label>
              <input
                type="text"
                name="siblings"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.siblings}
                className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
              />
              {formik.touched.siblings && formik.errors.siblings && (
                <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                  {formik.errors.siblings}
                </div>
              )}
            </div>
          )}
        </div>

        <h2 className="text-xl font-bold mt-10">Social Media</h2>
        <hr className="text-gray-200 mt-2 mb-5" />
        <div className="flex justify-between flex-wrap mb-5">
          <div className="relative mb-5 w-full sm:w-[48%]">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              Facebook
            </label>
            <input
              type="url"
              name="facebook"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.facebook}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
            />
            {formik.touched.facebook && formik.errors.facebook && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.facebook}
              </div>
            )}
          </div>
          <div className="relative mb-2 w-full sm:w-[48%]">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              Twitter
            </label>
            <input
              type="url"
              name="twitter"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.twitter}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
            />
            {formik.touched.twitter && formik.errors.twitter && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.twitter}
              </div>
            )}
          </div>
          <div className="relative mb-2 w-full sm:w-[32%]">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              Instagram
            </label>
            <input
              type="url"
              name="instagram"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.instagram}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
            />
            {formik.touched.instagram && formik.errors.instagram && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.instagram}
              </div>
            )}
          </div>
          <div className="relative mb-2 w-full sm:w-[32%]">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              LinkedIn
            </label>
            <input
              type="url"
              name="linkedin"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.linkedin}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
            />
            {formik.touched.linkedin && formik.errors.linkedin && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.linkedin}
              </div>
            )}
          </div>
          <div className="relative mb-2 w-full sm:w-[32%]">
            <label className="absolute left-3 top-[-10px] px-2 font-semibold bg-white text-sm">
              YouTube
            </label>
            <input
              type="url"
              name="youtube"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.youtube}
              className="border-2 outline-0 focus:border-blue-500 border-gray-300 p-3 rounded w-full"
            />
            {formik.touched.youtube && formik.errors.youtube && (
              <div className="bg-red-200 mt-1 rounded px-3 p-2 text-sm">
                {formik.errors.youtube}
              </div>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="block my-6 cursor-pointer bg-blue-500 text-white py-2 px-7 rounded-3xl">
          Save
        </button>
        <hr className="text-gray-200 mt-2 mb-5" />
        <button
          type="button"
          className="text-red-600 cursor-pointer text-sm font-bold"
        >
          Delete Account
        </button>
      </form>
    </div>
  );
}
