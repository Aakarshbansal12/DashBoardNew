import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';
import { axiosInstance, BASE_URL } from '../Config';

const AddCategory = () => {
    const [category, setCategory] = useState({
        name: "",
        image: null
    })
    const [preview, setPreview] = useState(null);
    const navigate = useNavigate();

    const backBtn = () => {
        navigate('/categoryList');
    }

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "name") {
            // Sanitize: trim + collapse multiple spaces into one
            const sanitized = value
                .trim()
                .replace(/\s{2,}/g, ' '); // explicitly replace 2+ spaces with one

            setCategory(prev => ({
                ...prev,
                [name]: sanitized,
            }));
        } else {
            setCategory(prevData => ({
                ...prevData,
                [name]: value,
            }));
        }
    };


    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Only allow png/jpeg/webp
            const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
            if (!allowedTypes.includes(file.type)) {
                alert("Only PNG, JPEG, and WEBP images are allowed!");
                return;
            }

            // Preview the selected image
            const imagePreview = URL.createObjectURL(file);

            setCategory((prevData) => ({
                ...prevData,
                image: file,
                preview: imagePreview, // store temporary preview URL
            }));
        }
    };



    const handleSubmit = async (e) => {
        e.preventDefault();

        // Frontend validation
        if (!category.name.trim() || !category.image) {
            toast.warning("Please fill in all fields before submitting!");
            return;
        }

        try {
            const formData = new FormData();
            formData.append("name", category.name);
            formData.append("company_name", category.company_name);
            if (category.image instanceof File) {
                formData.append("image", category.image);
            }

            const response = await axiosInstance.post(`${BASE_URL}/addCategory`, formData);

            // Success message
            toast.success('Category Added Successfully');

            setTimeout(() => {
                navigate("/categoryList");
            }, 500);

        } catch (error) {
            // Handle duplicate category or other validation errors
            if (error.response && error.response.status === 400) {
                toast.error(error.response.data.message); // Shows "Category name already exists"
            } else {
                toast.error("Something went wrong. Please try again.");
                console.log(error, "error in adding category");
            }
        }
    };

    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="card my-4">
                            <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                                <div className="bg-gradient-dark shadow-dark border-radius-lg pt-3 pb-2">
                                    <h6 className="text-white text-capitalize ps-3">Add Category</h6>
                                </div>
                            </div>
                            <div className="row justify-content-center mt-4 mb-4">
                                <div className="col-md-6">
                                    <div className="card-body">
                                        <form
                                            onSubmit={handleSubmit}
                                            className="text-center border border-dark border-opacity-75 rounded-4 p-4 shadow-sm"
                                        >
                                            <div
                                                className="form-group mb-4 d-flex align-items-center justify-content-between"
                                                style={{ maxWidth: "400px" }}
                                            >
                                                <label
                                                    className="form-label text-dark fw-bold mb-0 me-3"
                                                    style={{ minWidth: "120px", textAlign: "right" }}
                                                >
                                                    Image
                                                </label>

                                                <div style={{ flex: 1 }} className="d-flex flex-column">


                                                    <input
                                                        accept="image/jpeg, image/png, image/webp"
                                                        type="file"
                                                        className="form-control border border-dark border-opacity-75"
                                                        onChange={handleFileChange}
                                                    />

                                                </div>
                                            </div>
                                            {(category.preview || (category.image && !(category.image instanceof File))) && (
                                                <div className="text-center mb-2">
                                                    <img
                                                        src={
                                                            category.preview
                                                                ? category.preview
                                                                : `${BASE_URL}/${category.image}`
                                                        }
                                                        alt="Preview"
                                                        width="100"
                                                        className="rounded"
                                                    />
                                                </div>
                                            )}

                                            <div
                                                className="form-group mb-4 d-flex align-items-center justify-content-between"
                                                style={{ maxWidth: "400px" }}
                                            >
                                                <label
                                                    className="form-label text-dark fw-bold mb-0 me-3"
                                                    style={{ minWidth: "120px", textAlign: "right" }}
                                                >
                                                    Name:
                                                </label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    className="form-control border border-dark border-opacity-75"
                                                    onChange={handleChange}
                                                />
                                            </div>

                                            {/* Buttons */}
                                            <div className="d-flex justify-content-center gap-3 mt-4">
                                                <button type="submit" className="btn bg-gradient-dark text-white">
                                                    Add
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn bg-gradient-dark text-white"
                                                    onClick={backBtn}
                                                >
                                                    Back
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>



                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </>
    )
}

export default AddCategory
