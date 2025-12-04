import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { axiosInstance } from "./Config";
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";


const SignUp = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    country_code: "",
    number: "",
    location: "",
    password: "",
    confPassword: "",
    image: null,
  });

  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUserData((prev) => ({ ...prev, image: file }));
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (userData.password !== userData.confPassword) {
    toast.error("Passwords do not match!");
    return;
  }

  const formData = new FormData();
  Object.entries(userData).forEach(([key, value]) => {
    formData.append(key, value);
  });

  try {
    const res = await axiosInstance.post('/signUp', formData);
    console.log("Signup response:", res.data);

    if (res.status === 200 || res.data.message) {
      toast.success('User registered successfully!', {
        autoClose: 2000,
      });

      setTimeout(() => {
        navigate("/");
      }, 2000);
    } else {
      toast.error("Registration failed!");
    }
  } catch (error) {
    console.error("Signup error:", error);
    toast.error("Something went wrong!");
  }
};


  return (
    <>
      <div className="page-header min-vh-100">
        <div className="container">
          <div className="row">
            
            <div className="col-6 d-lg-flex d-none h-100 my-auto pe-0 position-absolute top-0 start-0 text-center justify-content-center flex-column">
              <div
                className="position-relative bg-gradient-primary h-100 m-3 px-7 border-radius-lg d-flex flex-column justify-content-center"
                style={{
                  backgroundImage: "url('../assets/img/illustrations/illustration-signup.jpg')",
                  backgroundSize: "cover"
                }}
              ></div>
            </div>

            
            <div className="col-xl-4 col-lg-5 col-md-7 d-flex flex-column ms-auto me-auto ms-lg-auto me-lg-5">
              <div className="card card-plain">
                <div className="card-header">
                  <h4 className="font-weight-bolder">Sign Up</h4>
                  <p className="mb-0">Enter your details to register</p>
                </div>
                <div className="card-body">
                  <form onSubmit={handleSubmit}>
                    <div className="input-group input-group-outline mb-3">
                      <input
                        type="text"
                        name="name"
                        value={userData.name}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Name"
                        required
                      />
                    </div>

                    <div className="input-group input-group-outline mb-3">
                      <input
                        type="email"
                        name="email"
                        value={userData.email}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Email"
                        required
                      />
                    </div>

                    <div className="input-group input-group-outline mb-3">
                      <input
                        type="text"
                        name="country_code"
                        value={userData.country_code}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Country Code (e.g. +91)"
                        required
                      />
                    </div>

                    <div className="input-group input-group-outline mb-3">
                      <input
                        type="text"
                        name="number"
                        value={userData.number}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Phone Number"
                        maxLength={10}
                        required
                      />
                    </div>

                    <div className="input-group input-group-outline mb-3">
                      <input
                        type="text"
                        name="location"
                        value={userData.location}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Location"
                        required
                      />
                    </div>

                    <div className="input-group input-group-outline mb-3">
                      <input
                        type="file"
                        accept="image/*"
                        className="form-control border border-dark border-opacity-75 ps-3 pe-3"
                        onChange={handleFileChange}
                      />
                    </div>

                    {preview && (
                      <div className="text-center mb-3">
                        <img
                          src={preview}
                          alt="Preview"
                          width="100"
                          height="100"
                          className="rounded-circle border"
                        />
                      </div>
                    )}

                    <div className="input-group input-group-outline mb-3">
                      <input
                        type="password"
                        name="password"
                        value={userData.password}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Password"
                        required
                      />
                    </div>

                    <div className="input-group input-group-outline mb-3">
                      <input
                        type="password"
                        name="confPassword"
                        value={userData.confPassword}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Confirm Password"
                        required
                      />
                    </div>

                    <div className="form-check form-check-info text-start ps-0">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="flexCheckDefault"
                        required
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexCheckDefault"
                      >
                        I agree to the{" "}
                        <span className="text-dark font-weight-bolder">
                          Terms and Conditions
                        </span>
                      </label>
                    </div>

                    <div className="text-center">
                      <button
                        type="submit"
                        className="btn btn-lg bg-gradient-dark w-100 mt-4 mb-0"
                      >
                        Sign Up
                      </button>
                    </div>
                  </form>
                </div>

                <div className="card-footer text-center pt-0 px-lg-2 px-1">
                  <p className="mb-2 text-sm mx-auto">
                    Already have an account?{" "}
                    <Link
                      to="/"
                      className="text-primary text-gradient font-weight-bold"
                    >
                      Sign In
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer/>
    </>
  )
}

export default SignUp