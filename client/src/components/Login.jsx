import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { axiosInstance } from './Config';
import { Eye, EyeOff } from "lucide-react";
import { toast, ToastContainer } from 'react-toastify';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const auth = async () => {
    if (token) {
      navigate("/dashboard");
    }
  };

  useEffect(() => {
    auth();
  }, []);
  const handleLogin = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const response = await axiosInstance.post('/logIn', { email, password });

      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        toast.success('Logged In Successfully');

        setTimeout(() => navigate('/dashboard'), 1500);

        return;
      } else {
        toast.error("Email Or Password is Incorrect");
      }
    } catch (err) {
      console.error(err);
      setError('Something went wrong! Please try again.');
    }

    setLoading(false);
  };



  return (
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
                  <h4 className="text-white font-weight-bolder text-center mt-2 mb-0">Sign in</h4>
                </div>
              </div>

              <div className="card-body">
                <form className="text-start" onSubmit={handleLogin} autoComplete="on">

                  {/* Email Input */}
                  <div className="input-group input-group-outline my-3">
                    <input
                      placeholder="Email"
                      type="email"
                      className="form-control"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      autoComplete="email"
                    />
                  </div>

                  <div className="input-group input-group-outline mb-3 position-relative">
                    <input
                      placeholder="Password"
                      type={showPassword ? "text" : "password"}
                      className="form-control"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      autoComplete="current-password"
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: "absolute",
                        right: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        cursor: "pointer",
                        color: "#6c757d",
                      }}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </span>
                  </div>

                  {/* Remember me */}
                  {/* <div className="form-check form-switch d-flex align-items-center mb-3">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="rememberMe"
                      defaultChecked
                    />
                    <label className="form-check-label mb-0 ms-3" htmlFor="rememberMe">
                      Remember me
                    </label>
                  </div> */}

                  {/* Error Message */}
                  {/* <div className="text-danger mb-2">{error && error}</div> */}

                  {/* Submit */}
                  <div className="text-center">
                    <button
                      type="submit"
                      className="btn bg-gradient-dark w-100 my-4 mb-2"
                      disabled={loading}
                    >
                      {loading ? "Signing in..." : "Sign in"}
                    </button>

                  </div>

                  {/* Signup Link */}
                  {/* <p className="mt-4 text-sm text-center">
                    Don't have an account?{' '}
                    <Link to="/signUp" className="text-primary text-gradient font-weight-bold">
                      Sign up
                    </Link>
                  </p> */}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Login;
