import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { axiosInstance, BASE_URL } from '../Config';

const UpdateFaq = () => {
    const [category, setCategory] = useState({
        question: "",
        answer: ""
    });

    const { id } = useParams();
    const navigate = useNavigate();

    const showData = async (id) => {
        try {
            const res = await axiosInstance.get(`/getFaq/${id}`)
            setCategory({
                question: res.data.question || "",
                answer: res.data.answer || ""
            });

        } catch (error) {
            console.log(error, "error in showing data");
        }
    }

    useEffect(() => {
        if (id) showData(id);
    }, [id]);

    const backBtn = () => {
        navigate("/faqList");
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        let newValue = value.replace(/ {2,}/g, " ");

        setCategory((prev) => ({
            ...prev,
            [name]: newValue,
        }));
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!category.question.trim() || !category.answer.trim()) {
            toast.warning("Please fill in all fields before submitting!");
            return;
        }
        try {
            const formData = new FormData();
            formData.append("question", category.question);
            formData.append("answer", category.answer);

            await axiosInstance.post(`/updateFaq/${id}`,
                formData
            );
            toast.success('FAQ Updated Successfully ')
            setTimeout(() => {
                navigate("/faqList");
            }, 2000)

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
                                    <h6 className="text-white text-capitalize ps-3">Edit FAQ</h6>
                                </div>
                            </div>
                            <div className="card-body px-8 pb-4">
                                <div className="about-us-form-wrapper mb-5 p-3 border rounded shadow-sm">
                                    <form onSubmit={handleSubmit}>
                                        <div className="form-group mb-3 px-4">
                                            <label className="form-label text-dark fw-bold">Question</label>
                                            <textarea
                                                name="question"
                                                className="form-control border border-dark border-opacity-75 ps-3"
                                                rows="2"
                                                value={category.question}
                                                onChange={handleChange}
                                            />

                                        </div>
                                        <div className="form-group mb-3 px-4">
                                            <label className="form-label text-dark fw-bold">Answer</label>
                                            <textarea
                                                name="answer"
                                                className="form-control border border-dark border-opacity-75 ps-3"
                                                rows="4"
                                                value={category.answer}
                                                onChange={handleChange}
                                            />

                                        </div>
                                        <div className="px-4">
                                            <button type="submit" className="btn bg-gradient-dark text-white mt-3 me-2">
                                                Save Changes
                                            </button>
                                            <button type="button" className="btn bg-gradient-dark text-white mt-3"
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
            <ToastContainer />
        </>
    )
}

export default UpdateFaq
