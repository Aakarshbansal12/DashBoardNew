import React from 'react'
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { axiosInstance, BASE_URL } from '../Config';

const ViewCategory = () => {
    const [users, setUsers] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate();
    const fetchCategory = async (id) => {
        try {
            const res = await axiosInstance.get(`/getCategory/${id}`);
            setUsers(res.data)

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }
    useEffect(() => {
        if (id) fetchCategory(id);
    }, [id]);
    const backBtn = () => {
        navigate("/categoryList");
    };
    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="card my-4">
                            <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                                <div className="bg-gradient-dark shadow-dark border-radius-lg pt-3 pb-2">
                                    <h6 className="text-white text-capitalize ps-3">{users?.name}</h6>
                                </div>
                            </div>

                            <div className="card-body px-4 pb-4">
                                <form >
                                    <div className="form-group mb-3">
                                        <label htmlFor="staticEmail" className="col-form-label fw-bold">Name</label>
                                        <input
                                            type="text"
                                            readOnly
                                            className="form-control border border-dark border-opacity-75 ps-3"
                                            id="staticEmail"
                                            value={users?.name}
                                        />
                                    </div>

                                    <div className="form-group mb-3">
                                        <img src={`${BASE_URL}/${users?.image}`} alt="" style={{ width: '137px', height: '137px' }} />

                                    </div>
                                    <button type="button" className="btn bg-gradient-dark text-white mt-3" onClick={backBtn}>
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

export default ViewCategory
