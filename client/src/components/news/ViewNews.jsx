import React from 'react'
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { axiosInstance, BASE_URL } from '../Config';
import { useEffect } from 'react';

const ViewNews = () => {
    const [user, setUser] = useState(null);
    const { id } = useParams();
    const fetchData = async (id) => {
        try {
            const res = await axiosInstance.get(`/getNews/${id}`);

            setUser(res);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }
    useEffect(() => {
        if (id) fetchData(id);
    }, [id]);

    const navigate = useNavigate();
    const backBtn = () => {
        navigate('/newsList')
    }
    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="card my-4">
                            <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                                <div className="bg-gradient-dark shadow-dark border-radius-lg pt-3 pb-2">
                                    <h6 className="text-white text-capitalize ps-3">View News</h6>
                                </div>
                            </div>
                            <div className="card-body px-4 pb-4">
                                <form >
                                    <div className="form-group mb-3">
                                        <label htmlFor="staticEmail" className="col-form-label fw-bold">Title</label>
                                        <input
                                            type="text"
                                            readOnly
                                            className="form-control border border-dark border-opacity-75 ps-3"
                                            id="staticEmail"
                                            value={user?.data?.title}
                                        />
                                    </div>
                                    <div className="form-group mb-3">
                                        <img src={`${BASE_URL}/${user?.data?.image}`} alt="" style={{ width: '137px', height: '137px' }} />

                                    </div>
                                    <div className="form-group mb-3">
                                        <label htmlFor="staticEmail" className="col-form-label fw-bold">Description</label>
                                        <input
                                            type="text"
                                            readOnly
                                            className="form-control border border-dark border-opacity-75 ps-3"
                                            id="staticEmail"
                                            value={user?.data?.description}
                                        />
                                    </div>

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
        </>
    )
}

export default ViewNews
