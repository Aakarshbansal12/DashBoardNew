import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';
import { axiosInstance, BASE_URL } from '../Config';

const UpdateNews = () => {
    const [category, setCategory] = useState({
        title: "",
        description: "",
        image: null
    });
    const [preview, setPreview] = useState(null);

    const { id } = useParams();
    const navigate = useNavigate();

    const showData = async (id) => {
        try {
            const res = await axiosInstance.get(`/getNews/${id}`)
            setCategory({
                title: res.data.title || "",
                description: res.data.description || "",
                image: res.data.image || null,
            });
            if (res.data.image) {
                setPreview(`${BASE_URL}/${res.data.image}`);
            }
        } catch (error) {
            console.log(error, "error in showing data");
        }
    }

    useEffect(() => {
        if (id) showData(id);
    }, [id]);

    const backBtn = () => {
        navigate("/newsList");
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        let newValue = value.replace(/ {2,}/g, " ");

        setCategory((prev) => ({
            ...prev,
            [name]: newValue,
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
        if (!allowedTypes.includes(file.type)) {
            e.target.value = "";
            return;
        }

        setCategory((prevData) => ({
            ...prevData,
            image: file,
        }));

        setPreview(URL.createObjectURL(file));
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!category.title.trim() || !category.description.trim() || !category.image) {
            toast.warning("Please fill in all fields before submitting!");
            return;
        }
        try {
            const formData = new FormData();
            formData.append("title", category.title);
            formData.append("description", category.description);
            if (category.image instanceof File) {
                formData.append("image", category.image);
            } else if (typeof category.image === "string") {
                formData.append("oldImage", category.image);
            }

            await axiosInstance.post(`/updateNews/${id}`,
                formData
            );
            toast.success('User Data Updated Successfully ')
            setTimeout(() => {
                navigate("/newsList");
            }, 500)

        } catch (error) {
            console.log(error, "error in handle Submit");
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
                                    <h6 className="text-white text-capitalize ps-3">Edit News</h6>
                                </div>
                            </div>
                            <div className="card-body px-4 pb-4">
                                <form onSubmit={handleSubmit}>
                                    <div className="form-group mb-3">
                                        <label className="form-label text-dark fw-bold">title</label>
                                        <textarea
                                            type="text"
                                            name="title"
                                            className="form-control border border-dark border-opacity-75 ps-3"
                                            value={category.title}
                                            maxLength={100}
                                            rows={1}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="form-group mb-4">
                                        <label className="form-label text-dark fw-bold">Upload File</label>
                                        <input
                                            type="file"
                                            accept="image/jpeg, image/png, image/webp"
                                            className="form-control border border-dark border-opacity-75 ps-3 pe-3"
                                            onChange={handleFileChange}
                                        />
                                        {preview && (
                                            <img
                                                src={preview}
                                                alt="Preview"
                                                className="mt-3 rounded"
                                                style={{ width: "200px", height: "200px", objectFit: "cover" }}
                                            />
                                        )}
                                    </div>
                                    <div className="form-group mb-3">
                                        <label className="form-label text-dark fw-bold">Description</label>
                                        <textarea
                                            type="text"
                                            name="description"
                                            className="form-control border border-dark border-opacity-75 ps-3"
                                            value={category.description}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <button type="submit" className="btn bg-gradient-dark text-white mt-3 me-2">
                                        Save Changes
                                    </button>
                                    <button type="button" className="btn bg-gradient-dark text-white mt-3"
                                        onClick={backBtn}
                                    >
                                        Back
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </>
    )
}

export default UpdateNews
