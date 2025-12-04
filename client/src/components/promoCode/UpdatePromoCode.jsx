import React from 'react'
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { axiosInstance } from '../Config';
import { useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';

const UpdatePromoCode = () => {
    const [promo, setPromo] = useState({
        code: "",
        discount: ""
    });
    const { id } = useParams();
    const navigate = useNavigate();

    const showData = async (id) => {
        try {
            const res = await axiosInstance.get(`/getPromo/${id}`)
            setPromo({
                code: res.data.code || "",
                discount: res.data.discount || "",
            });

        } catch (error) {
            console.log(error, "error in showing data");
        }
    }

    useEffect(() => {
        if (id) showData(id);
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        let newValue = value;
        newValue = newValue.replace(/\s+/g, "");

        if (name === "discount") {
            newValue = newValue.replace(/\D/g, "");
        }

        setPromo((prevData) => ({
            ...prevData,
            [name]: newValue,
        }));
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!String(promo.code).trim() || !String(promo.discount).trim()) {
            toast.warning("Please fill in all fields before submitting!");
            return;
        }
        try {
            const formData = new FormData();
            formData.append("code", promo.code);
            formData.append("discount", promo.discount);

            await axiosInstance.post(`/updatePromo/${id}`,
                formData
            );
            toast.success('User Data Updated Successfully ')
            setTimeout(() => {
                navigate("/promoCodeList");
            }, 500)
        } catch (error) {
            console.log(error, "error in handle Submit");
        }
    }

    const backBtn = () => {
        navigate("/promoCodeList");
    };

    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="card my-4">
                            <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                                <div className="bg-gradient-dark shadow-dark border-radius-lg pt-3 pb-2">
                                    <h6 className="text-white text-capitalize ps-3">Edit Promo</h6>
                                </div>
                            </div>
                            <div className="card-body px-4 pb-4">
                                <form onSubmit={handleSubmit}>
                                    <div className="form-group mb-3">
                                        <label className="form-label text-dark fw-bold">code</label>
                                        <input
                                            type="text"
                                            name="code"
                                            className="form-control border border-dark border-opacity-75 ps-3"
                                            value={promo.code}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="form-group mb-3">
                                        <label className="form-label text-dark fw-bold">Discount ($)</label>
                                        <input
                                            type="text"
                                            name="discount"
                                            className="form-control border border-dark border-opacity-75 ps-3"
                                            value={promo.discount}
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

export default UpdatePromoCode
