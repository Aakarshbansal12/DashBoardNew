import React from 'react'
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom'
import { axiosInstance } from '../Config';
import { useEffect } from 'react';

const ViewBooking = () => {
    const [user, setUser] = useState(null);
    const { id } = useParams();
    const fetchData = async (id) => {
        try {
            const res = await axiosInstance.get(`/getBooking/${id}`);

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
        navigate('/bookingList')
    }
    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="card my-4">
                            <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                                <div className="bg-gradient-dark shadow-dark border-radius-lg pt-3 pb-2">
                                    <h6 className="text-white text-capitalize ps-3">View Booking</h6>
                                </div>
                            </div>
                            <div className="card-body px-4 pb-4">
                                <form >
                                    <div className="form-group mb-3">
                                        <label htmlFor="staticEmail" className="col-form-label fw-bold">User Name</label>
                                        <input
                                            type="text"
                                            readOnly
                                            className="form-control border border-dark border-opacity-75 ps-3"
                                            id="staticEmail"
                                            value={user?.data?.bookingUser?.name}
                                        />
                                    </div>
                                    <div className="form-group mb-3">
                                        <label htmlFor="staticEmail" className="col-form-label fw-bold">Product Name</label>
                                        <input
                                            type="text"
                                            readOnly
                                            className="form-control border border-dark border-opacity-75 ps-3"
                                            id="staticEmail"
                                            value={user?.data?.bookingProduct?.name}
                                        />
                                    </div>
                                    <div className="form-group mb-3">
                                        <label htmlFor="staticEmail" className="col-form-label fw-bold">Booking Code</label>
                                        <input
                                            type="text"
                                            readOnly
                                            className="form-control border border-dark border-opacity-75 ps-3"
                                            id="staticEmail"
                                        value={user?.data?.booking_code}
                                        />
                                    </div>
                                    <div className="form-group mb-3">
                                        <label htmlFor="staticEmail" className="col-form-label fw-bold">Booking Date</label>
                                        <input
                                            type="text"
                                            readOnly
                                            className="form-control border border-dark border-opacity-75 ps-3"
                                            id="staticEmail"
                                        value={user?.data?.booking_date}
                                        />
                                    </div>

                                    <div className="form-group mb-3">
                                        <label htmlFor="staticEmail" className="col-form-label fw-bold">Booking Time</label>
                                        <input
                                            type="text"
                                            readOnly
                                            className="form-control border border-dark border-opacity-75 ps-3"
                                            id="staticEmail"
                                        value={user?.data?.booking_time}
                                        />
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="form-group mb-3">
                                                <label htmlFor="startDate" className="col-form-label fw-bold">Start Date</label>
                                                <input
                                                    type="text"
                                                    readOnly
                                                    className="form-control border border-dark border-opacity-75 ps-3"
                                                    id="startDate"
                                                    value={user?.data?.start_date}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <div className="form-group mb-3">
                                                <label htmlFor="endDate" className="col-form-label fw-bold">End Date</label>
                                                <input
                                                    type="text"
                                                    readOnly
                                                    className="form-control border border-dark border-opacity-75 ps-3"
                                                    id="endDate"
                                                    value={user?.data?.end_date}
                                                />
                                            </div>
                                        </div>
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

export default ViewBooking
