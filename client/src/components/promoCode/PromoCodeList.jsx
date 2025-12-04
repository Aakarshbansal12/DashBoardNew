import React from 'react'
import { useState } from 'react';
import { axiosInstance } from '../Config';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit, Trash } from 'react-feather'
import { toast, ToastContainer } from 'react-toastify';
import Swal from 'sweetalert2';
import ResponsivePagination from 'react-responsive-pagination';
import { Tooltip } from 'react-tooltip';

const PromoCodeList = () => {
    const [promo, setPromo] = useState([]);
    const [isToastVisible, setToastVisible] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const totalPages = Math.ceil(promo.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = promo.slice(indexOfFirstItem, indexOfLastItem);

    const navigate = useNavigate();
    const fetchData = async () => {
        try {
            const res = await axiosInstance.get("/getAllPromo");
            setPromo(res.data);

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }

    const handleStatusToggle = async (id) => {
        try {
            const res = await axiosInstance.post(`/updatePromoStatus/${id}`, {},);

            if (res.data && res.data.status !== undefined) {
                setPromo((prevData) =>
                    prevData.map((user) =>
                        user.id === id ? { ...user, status: String(res.data.status) } : user
                    )
                );

                if (!isToastVisible) {
                    setToastVisible(true);
                    toast.success("User Status Updated Successfully", {
                        onClose: () => setToastVisible(false),
                    });
                }
            }
        } catch (error) {
            console.error('Error in handleStatusToggle:', error);
        }
    };

    const handleUpdate = (id) => {
        navigate(`/updatePromo/${id}`);
    };
    const handleDelete = async (id) => {
        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
                confirmButton: "btn btn-success mx-2",
                cancelButton: "btn btn-danger mx-2",
            },
            buttonsStyling: false,
        });

        swalWithBootstrapButtons
            .fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Yes, delete it!",
                cancelButtonText: "No, cancel!",
                reverseButtons: true,
            })
            .then(async (result) => {
                if (result.isConfirmed) {
                    try {
                        await axiosInstance.post(`/deletePromo/${id}`);

                        setPromo((prevUsers) => prevUsers.filter((user) => user.id !== id));

                        swalWithBootstrapButtons.fire({
                            title: "Deleted!",
                            text: "User has been deleted successfully.",
                            icon: "success",
                        });
                    } catch (error) {
                        console.error("Error deleting user:", error);
                        swalWithBootstrapButtons.fire({
                            title: "Error!",
                            text: "Failed to delete user.",
                            icon: "error",
                        });
                    }
                } else if (result.dismiss === Swal.DismissReason.cancel) {
                    swalWithBootstrapButtons.fire({
                        title: "Cancelled",
                        text: "Your data is safe :)",
                        icon: "error",
                    });
                }
            });
    };
    const handleAdd = () => {
        navigate('/addPromo')
    }
    useEffect(() => {
        fetchData();
    }, [])
    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="card my-4">
                            <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                                <div className="bg-gradient-dark shadow-dark border-radius-lg pt-3 pb-2 d-flex justify-content-between align-items-center px-3">
                                    <h6 className="text-white text-capitalize m-0">Promo List</h6>

                                    <div>
                                        <button
                                            data-tooltip-id="addTip"
                                            data-tooltip-content="Click to add a new category"
                                            className="btn btn-success text-white"
                                            onClick={handleAdd}
                                        >
                                            Add
                                        </button>
                                        <Tooltip id="addTip" place="bottom" />
                                    </div>
                                </div>
                            </div>
                            <div className="card-body px-0 pb-2">
                                <div className="table-responsive p-0">
                                    <table className="table align-items-center mb-0">
                                        <thead>
                                            <tr>
                                                <th className="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 text-center" style={{ width: "10%" }}>
                                                    S.no
                                                </th>
                                                <th className="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 text-center" style={{ width: "25%" }}>
                                                    Code
                                                </th>
                                                <th className="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 text-center" style={{ width: "20%" }}>
                                                    Discount ($)
                                                </th>
                                                <th className="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 text-center" style={{ width: "15%" }}>
                                                    Status
                                                </th>
                                                <th className="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 text-center" style={{ width: "30%" }}>
                                                    Action
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {currentItems.map((user, index) => (
                                                <tr key={user.id} className="align-middle">

                                                    <td className="text-xs font-weight-bold text-center">
                                                        {(currentPage - 1) * itemsPerPage + (index + 1)}
                                                    </td>

                                                    <td className="text-xs font-weight-bold text-center">
                                                        {user.code}
                                                    </td>

                                                    <td className="text-xs font-weight-bold text-center">
                                                        {user.discount}
                                                    </td>

                                                    <td className="text-xs font-weight-bold text-center">
                                                        <button
                                                            className={`btn btn-sm ${user.status === "1" ? "bg-gradient-success" : "bg-gradient-danger"
                                                                } text-white`}
                                                            onClick={() => handleStatusToggle(user.id)}
                                                        >
                                                            {user.status === "1" ? "Active" : "Inactive"}
                                                        </button>
                                                    </td>

                                                    <td className="text-xs font-weight-bold text-center">
                                                        <div className="d-flex justify-content-center gap-3">
                                                            <button className="bg-transparent border-0 text-secondary"
                                                                onClick={() => handleUpdate(user.id)}>
                                                                <Edit size={18} />
                                                            </button>

                                                            <button className="bg-transparent border-0 text-secondary"
                                                                onClick={() => handleDelete(user.id)}>
                                                                <Trash size={18} />
                                                            </button>
                                                        </div>
                                                    </td>

                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>

                                </div>
                            </div>
                        </div>
                        <div className="d-flex justify-content-center mt-3">
                            <ResponsivePagination
                                current={currentPage}
                                total={totalPages}
                                onPageChange={setCurrentPage}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </>
    )
}

export default PromoCodeList
