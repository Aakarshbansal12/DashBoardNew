import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { axiosInstance, BASE_URL } from '../Config';
import { toast, ToastContainer } from 'react-toastify';

const AddNews = () => {
    const navigate = useNavigate();
    const [news, setNews] = useState({
        title: "",
        description: "",
        image: null
    })

    const backBtn = () => {
        navigate('/newsList');
    }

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

            setNews((prevData) => ({
                ...prevData,
                image: file,
                preview: imagePreview, // store temporary preview URL
            }));
        }
    };
    const handleChange = (e) => {
        const { name, value } = e.target;

        let newValue = value.replace(/[^A-Za-z0-9 ]/g, "");

        newValue = newValue.replace(/\s+/g, " ");
        newValue = newValue.trimStart(); 

        setNews((prevData) => ({
            ...prevData,
            [name]: newValue,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!news.title.trim() || !news.description.trim() || !news.image) {
            toast.warning("Please fill in all fields before submitting!");
            return;
        }
        try {
            const formData = new FormData();
            formData.append("title", news.title);
            formData.append("description", news.description);
            formData.append("image", news.image);

            await axiosInstance.post(`/addNews`, formData);
            toast.success("News Added Successfully");

            setTimeout(() => {
                navigate("/newsList");
            }, 500);
        } catch (error) {
            console.log(error, 'erro in handle submit');
        }
    }
    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="card my-4">
                            <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                                <div className="bg-gradient-dark shadow-dark border-radius-lg pt-3 pb-2">
                                    <h6 className="text-white text-capitalize ps-3">Add News</h6>
                                </div>
                            </div>
                            <div className="row justify-content-center mt-4 ">
                                <div className="col-md-10">
                                    <div className="card-body">
                                        <div style={{ width: "100%" }} className="d-flex justify-content-center">
                                            <form
                                                className="border border-dark border-opacity-75 rounded-4 p-4 shadow-sm w-100"
                                                style={{ maxWidth: "1400px" }}
                                                onSubmit={handleSubmit}
                                            >
                                                <div className="col-12 d-flex align-items-center mb-3">
                                                    <label
                                                        className="form-label text-dark fw-bold mb-0"
                                                        style={{ minWidth: "125px", textAlign: "left" }}
                                                    >
                                                        Image
                                                    </label>
                                                    <input
                                                        accept="image/jpeg, image/png, image/webp"
                                                        type="file"
                                                        className="form-control border border-dark border-opacity-75"
                                                        style={{ width: "700px" }}
                                                        onChange={handleFileChange}
                                                    />
                                                </div>
                                                {(news.preview || (news.image && !(news.image instanceof File))) && (
                                                    <div className="text-center mb-2">
                                                        <img
                                                            src={
                                                                news.preview
                                                                    ? news.preview
                                                                    : `${BASE_URL}/${news.image}`
                                                            }
                                                            alt="Preview"
                                                            width="100"
                                                            className="rounded"
                                                        />
                                                    </div>
                                                )}
                                                <div className="col-12 d-flex align-items-center mb-3">
                                                    <label
                                                        className="form-label text-dark fw-bold mb-0"
                                                        style={{ minWidth: "125px", textAlign: "left" }}
                                                    >
                                                        Title
                                                    </label>
                                                    <textarea
                                                        type="text"
                                                        name="title"
                                                        className="form-control border border-dark border-opacity-75 p-2 "
                                                        style={{ width: "700px" }}
                                                        rows={1}
                                                        value={news.title}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                                <div className="col-12 d-flex align-items-center mb-3">
                                                    <label
                                                        className="form-label text-dark fw-bold mb-0"
                                                        style={{ minWidth: "125px", textAlign: "left" }}
                                                    >
                                                        Description
                                                    </label>
                                                    <textarea
                                                        type="text"
                                                        name="description"
                                                        className="form-control border border-dark border-opacity-75 p-2 "
                                                        style={{ width: "700px" }}
                                                        value={news.description}
                                                        onChange={handleChange}
                                                    />
                                                </div>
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
            </div>
            <ToastContainer/>
        </>
    )
}

export default AddNews
