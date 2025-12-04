import React, { useState, useEffect } from "react";
import { axiosInstance } from "../Config";
import { EditorState, ContentState, convertToRaw } from "draft-js";
import { Editor } from "react-draft-wysiwyg";
import htmlToDraft from "html-to-draftjs";
import draftToHtml from "draftjs-to-html";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import { toast, ToastContainer } from "react-toastify";

const AboutUs = () => {

    const [users, setUsers] = useState({
        title: "",
        content: "",
        images: []
    });

    const [images, setImages] = useState([]); 
    const [previewImages, setPreviewImages] = useState([]); 

    const [editorState, setEditorState] = useState(() =>
        EditorState.createEmpty()
    );

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);

        const previews = files.map((file) => URL.createObjectURL(file));
        setPreviewImages(previews);

        setUsers((prev) => ({
            ...prev,
            images: files
        }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        let newValue = value.replace(/ {2,}/g, " ");
        setUsers((prevData) => ({
            ...prevData,
            [name]: newValue,
        }));
    };

    const handleEditorChange = (state) => {
        setEditorState(state);
        const htmlContent = draftToHtml(convertToRaw(state.getCurrentContent()));

        setUsers((prevData) => ({
            ...prevData,
            content: htmlContent,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const plainText = users.content
            .replace(/<[^>]+>/g, "")
            .replace(/&nbsp;/g, "")
            .trim();

        if (!users.title.trim() || !plainText) {
            toast.warning("Content field cannot be empty!");
            return;
        }

        const totalImages = images.length + (users.images?.length || 0);
        if (totalImages === 0) {
            toast.error("Please add at least 1 image!");
            return;
        }

        try {
            const formData = new FormData();
            formData.append("title", users.title);
            formData.append("content", users.content);

            if (users.images && users.images.length > 0) {
                users.images.forEach((img) => {
                    formData.append("image", img);
                });
            }

            await axiosInstance.post(`/getAboutUs`, formData);
            toast.success("About Us updated successfully!");

            setPreviewImages([]);
            setUsers(prev => ({ ...prev, images: [] }));

            fetchData();

        } catch (error) {
            console.error("Error:", error);
            toast.error("Failed to update About Us!");
        }
    };

    const fetchData = async () => {
        try {
            const res = await axiosInstance.get(`/getAboutUs`);
            const cmsData = res.data.data;

            if (cmsData) {
                setUsers({
                    title: cmsData.title || "",
                    content: cmsData.content || "",
                    images: []
                });

                if (cmsData.aboutusImage) {
                    setImages(cmsData.aboutusImage);
                }

                if (cmsData.content) {
                    const blocks = htmlToDraft(cmsData.content);
                    const contentState = ContentState.createFromBlockArray(
                        blocks.contentBlocks,
                        blocks.entityMap
                    );
                    setEditorState(EditorState.createWithContent(contentState));
                }
            }

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    const handleDeleteImage = async (id) => {
        try {
            await axiosInstance.post(`/deleteAboutUsImage/${id}`);

            setImages((prev) => prev.filter((img) => img.id !== id));

            toast.success("Image removed!");
        } catch (error) {
            console.error("Delete failed:", error);
            toast.error("Failed to delete image!");
        }
    };

    const handleDeletePreview = (index) => {
        setPreviewImages(prev => prev.filter((_, i) => i !== index));
        setUsers(prev => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index)
        }));
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-12">
                    <div className="card my-4">

                        <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                            <div className="bg-gradient-dark shadow-dark border-radius-lg pt-3 pb-2">
                                <h6 className="text-white text-capitalize ps-3">About Us</h6>
                            </div>
                        </div>

                        <div className="card-body px-4 pb-4">

                            {/* ⭐ FIRST FORM (ABOUT US) */}
                            <div className="about-us-form-wrapper mb-5 p-3 border rounded shadow-sm">
                                <h5>Type 1</h5>
                                <form onSubmit={handleSubmit}>

                                    {/* TITLE */}
                                    <div className="form-group mb-3">
                                        <label className="fw-bold">Title</label>
                                        <input
                                            type="text"
                                            name="title"
                                            readOnly
                                            className="form-control border border-dark border-opacity-75 ps-3"
                                            value={users.title}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    {/* IMAGES */}
                                    <div className="form-group mb-3">
                                        <label className="fw-bold">Images</label>

                                        {/* EXISTING IMAGES */}
                                        <div className="mb-2 d-flex flex-wrap gap-3">
                                            {images?.map((img) => (
                                                <div key={img.id} className="position-relative">
                                                    <img
                                                        src={`${process.env.REACT_APP_BASE_URL}/${img.image}`}
                                                        alt="About Us"
                                                        style={{
                                                            width: "120px",
                                                            height: "120px",
                                                            objectFit: "cover",
                                                            borderRadius: "10px",
                                                            border: "1px solid #333"
                                                        }}
                                                    />
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-danger position-absolute top-0 end-0"
                                                        onClick={() => handleDeleteImage(img.id)}
                                                        style={{
                                                            padding: "2px 6px",
                                                            borderRadius: "50%",
                                                            cursor: "pointer"
                                                        }}
                                                    >
                                                        ×
                                                    </button>
                                                </div>
                                            ))}
                                        </div>

                                        {/* PREVIEW NEW IMAGES */}
                                        {previewImages.length > 0 && (
                                            <div className="mb-2 d-flex flex-wrap gap-3">
                                                {previewImages.map((src, index) => (
                                                    <div key={index} className="position-relative">
                                                        <img
                                                            src={src}
                                                            alt="Preview"
                                                            style={{
                                                                width: "120px",
                                                                height: "120px",
                                                                objectFit: "cover",
                                                                borderRadius: "10px",
                                                                border: "2px solid green"
                                                            }}
                                                        />
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-danger position-absolute top-0 end-0"
                                                            onClick={() => handleDeletePreview(index)}
                                                            style={{
                                                                padding: "2px 6px",
                                                                borderRadius: "50%",
                                                                cursor: "pointer"
                                                            }}
                                                        >
                                                            ×
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        <input
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            className="form-control border border-dark border-opacity-75"
                                            onChange={handleImageChange}
                                        />
                                    </div>

                                    {/* CONTENT */}
                                    <div className="form-group mb-3">
                                        <label className="fw-bold">Content</label>
                                        <div className="border border-dark border-opacity-75 rounded p-2 bg-light">
                                            <Editor
                                                editorState={editorState}
                                                onEditorStateChange={handleEditorChange}
                                            />
                                        </div>
                                    </div>

                                    <button type="submit" className="btn btn-dark mt-3">
                                        Update
                                    </button>

                                </form>

                            </div>


                            {/* <div className="another-form-wrapper p-3 border rounded shadow-sm">
                                
                            </div> */}

                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </div>
    );
};

export default AboutUs;
