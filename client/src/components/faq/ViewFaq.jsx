import React from 'react'
import { axiosInstance } from '../Config';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect } from 'react';

const ViewFaq = () => {
    const [users, setUsers] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate();

    const fetchData = async (id) => {
        try {
            const res = await axiosInstance.get(`/getFaq/${id}`);
            console.log(res, '//////////')

            setUsers(res.data)

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }
    useEffect(() => {
        if (id) fetchData(id);
    }, [id]);
    const backBtn = () => {
        navigate('/faqList')
    }
    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="card my-4">
                            <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                                <div className="bg-gradient-dark shadow-dark border-radius-lg pt-3 pb-2">
                                    <h6 className="text-white text-capitalize ps-3">FAQ's</h6>
                                </div>
                            </div>
                            <div className="card-body px-8 pb-4">
                                <div className="about-us-form-wrapper mb-5 p-3 border rounded shadow-sm">
                                    <form >
                                        <div className="form-group mb-3 px-4">
                                            <label htmlFor="staticEmail" className="col-form-label fw-bold">Question</label>
                                            <textarea
                                                type="text"
                                                readOnly
                                                className="form-control border border-dark border-opacity-75 ps-3"
                                                id="staticEmail"
                                                rows={1}
                                                value={users?.question}
                                            />
                                        </div>
                                        <div className="form-group mb-3 px-4">
                                            <label htmlFor="staticEmail" className="col-form-label fw-bold">Answer</label>
                                            <textarea
                                                type="text"
                                                readOnly
                                                className="form-control border border-dark border-opacity-75 ps-3"
                                                id="staticEmail"
                                                rows={3}
                                                value={users?.answer}
                                            />
                                        </div>

                                        <div className="px-4">
                                            <button
                                                type="button"
                                                className="btn bg-gradient-dark text-white mt-3"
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
        </>
    )
}

export default ViewFaq
