import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify';
import { axiosInstance } from '../Config';

const AddPromo = () => {
    const navigate = useNavigate();
    const [promo, setPromo] = useState({
        code: "",
        discount: ""
    })

    const handleChange = (e) => {
        const { name, value } = e.target;

        let newValue = value;
        newValue = newValue.replace(/\s/g, "");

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
        if (!promo.code.trim() || !promo.discount.trim()) {
            toast.warning("Please fill in all fields before submitting!");
            return;
        }
        try {
            const formData = new FormData();
            formData.append("code", promo.code);
            formData.append("discount", promo.discount);

            await axiosInstance.post(`/addPromo`, formData);
            toast.success("Promo Code Added Successfully");

            setTimeout(() => {
                navigate("/promoCodeList");
            }, 500);
        } catch (error) {
            console.log(error, 'erro in handle submit');
        }
    }
    const backBtn = () => {
        navigate('/promoCodeList');
    };
    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="card my-4">
                            <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                                <div className="bg-gradient-dark shadow-dark border-radius-lg pt-3 pb-2">
                                    <h6 className="text-white text-capitalize ps-3">Add Promo</h6>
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
                                                        Code
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="code"
                                                        maxLength={15}
                                                        className="form-control border border-dark border-opacity-75 p-2 "
                                                        style={{ width: "600px" }}
                                                        value={promo.code}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                                <div className="col-12 d-flex align-items-center mb-3">
                                                    <label
                                                        className="form-label text-dark fw-bold mb-0"
                                                        style={{ minWidth: "125px", textAlign: "left" }}
                                                    >
                                                        Discount($)
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="discount"
                                                        maxLength={4}
                                                        className="form-control border border-dark border-opacity-75 p-2 "
                                                        style={{ width: "600px" }}
                                                        value={promo.discount}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                                <button type="submit" className="btn bg-gradient-dark text-white mt-3 me-2">
                                                    Add  Code
                                                </button>

                                                <button type="button" onClick={backBtn} className="btn bg-gradient-dark text-white mt-3">
                                                    Back
                                                </button>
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

export default AddPromo
