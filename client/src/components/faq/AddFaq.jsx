import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import { axiosInstance } from '../Config';

const AddFaq = () => {
    const navigate = useNavigate();
    const backBtn = () => {
        navigate('/faqList');
    }
    const [news, setNews] = useState({
        question: "",
        answer: "",

    })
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
        if (!news.question.trim() || !news.answer.trim()) {
            toast.warning("Please fill in all fields before submitting!");
            return;
        }
        try {
            const formData = new FormData();
            formData.append("question", news.question);
            formData.append("answer", news.answer);

            await axiosInstance.post(`/addFaq`, formData);
            toast.success("News Added Successfully");

            setTimeout(() => {
                navigate("/faqList");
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
                                    <h6 className="text-white text-capitalize ps-3">Add FAQ</h6>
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
                                                        Question
                                                    </label>
                                                    <textarea
                                                        type="text"
                                                        name="question"
                                                        className="form-control border border-dark border-opacity-75 p-2 "
                                                        style={{ width: "700px" }}
                                                        rows={1}
                                                        value={news.question}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                                <div className="col-12 d-flex align-items-center mb-3">
                                                    <label
                                                        className="form-label text-dark fw-bold mb-0"
                                                        style={{ minWidth: "125px", textAlign: "left" }}
                                                    >
                                                        Answer
                                                    </label>
                                                    <textarea
                                                        type="text"
                                                        name="answer"
                                                        className="form-control border border-dark border-opacity-75 p-2 "
                                                        style={{ width: "700px" }}
                                                        value={news.answer}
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
            <ToastContainer />
        </>
    )
}

export default AddFaq
