import React, { useState, useRef } from 'react';
import { axiosInstance } from './Config';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';

const VerifyOtp = () => {
    const [otp, setOtp] = useState(['', '', '', '']);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const inputRefs = useRef([]);

    const handleChange = (e, index) => {
        const value = e.target.value;

        if (!/^\d*$/.test(value)) return; 

        const newOtp = [...otp];
        newOtp[index] = value.slice(-1); 
        setOtp(newOtp);

        if (value && index < 3) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        if (loading) return;

        const enteredOtp = otp.join('');
        if (enteredOtp.length < 4) {
            toast.error("Please enter a 4-digit OTP");
            return;
        }

        setLoading(true);
        try {
            const res = await axiosInstance.post('/verifyOtp', { otp: enteredOtp });

            if (res.data.token) {
                localStorage.setItem('token', res.data.token);
                toast.success('OTP Verified');
                setTimeout(() => navigate('/dashboard'), 1500);
            }
        } catch (error) {
            console.error(error);
            if (error.response && error.response.status === 400) {
                toast.error(error.response.data.message || "Invalid OTP");
            } else {
                toast.error("Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div
                className="page-header align-items-start min-vh-100"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1497294815431-9365093b7331?auto=format&fit=crop&w=1950&q=80')",
                }}
            >
                <span className="mask bg-gradient-dark opacity-6"></span>
                <div className="container my-auto">
                    <div className="row">
                        <div className="col-lg-4 col-md-8 col-12 mx-auto">
                            <div className="card z-index-0 fadeIn3 fadeInBottom">
                                <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                                    <div className="bg-gradient-dark shadow-dark border-radius-lg py-3 pe-1">
                                        <h4 className="text-white font-weight-bolder text-center mt-2 mb-0">Verify OTP</h4>
                                    </div>
                                </div>
                                <div className="card-body">
                                    <form className="text-center" onSubmit={handleVerify} autoComplete="on">
                                        <div className="d-flex justify-content-center my-3">
                                            {otp.map((digit, index) => (
                                                <input
                                                    key={index}
                                                    type="text"
                                                    maxLength="1"
                                                    value={digit}
                                                    onChange={(e) => handleChange(e, index)}
                                                    onKeyDown={(e) => handleKeyDown(e, index)}
                                                    ref={(el) => (inputRefs.current[index] = el)}
                                                    className="form-control text-center"
                                                    style={{
                                                        fontSize: '2rem',
                                                        width: '3rem',
                                                        height: '3rem',
                                                        border: '1px solid black',
                                                        marginRight: index !== otp.length - 1 ? '1.5rem' : '0',
                                                    }}
                                                />
                                            ))}
                                        </div>
                                        <div className="text-center">
                                            <button
                                                type="submit"
                                                className="btn bg-gradient-dark w-100 my-4 mb-2"
                                                disabled={loading}
                                            >
                                                {loading ? "Verifying..." : "Verify OTP"}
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
    );
};

export default VerifyOtp;
