import React, { useEffect, useState } from 'react'
import { axiosInstance, BASE_URL } from '../Config';
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';
import { Edit, Trash, Eye } from 'react-feather';
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const EquipmentList = () => {
    const [equipment, setEquipment] = useState([]);
    const [isToastVisible, setToastVisible] = useState(false);
    const navigate = useNavigate();
    const handleView = (id) => {
        navigate(`/viewEquipment/${id}`);
    };
    const handleEdit = (id) => {
        navigate(`/updateEquipment/${id}`);
    };

    const fetchEquipmentData = async () => {
        try {
            const res = await axiosInstance.get("/getProductList");
            setEquipment(res.data);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }
    const handleAdd = () => {
        navigate('/addEquipment')
    }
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
                        await axiosInstance.post(`/deleteProduct/${id}`);

                        setEquipment((prevUsers) => prevUsers.filter((user) => user.id !== id));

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
    const handleStatusToggle = async (id) => {
        try {
            const res = await axiosInstance.post(`/updateProductStatus/${id}`, {},);

            if (res.data && res.data.status !== undefined) {
                setEquipment((prevData) =>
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
    useEffect(() => {
        fetchEquipmentData();
    }, [])
    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="card my-4">
                            <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                                <div className="bg-gradient-dark shadow-dark border-radius-lg pt-3 pb-2 d-flex justify-content-between align-items-center px-3">
                                    <h6 className="text-white text-capitalize m-0">Equipment List</h6>

                                    <div>
                                        <button
                                            data-tooltip-id="addTip"
                                            data-tooltip-content="Click to add a new Equipment"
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
                                    <table className="table align-items-center text-center mb-0">
                                        <thead className="align-middle">
                                            <tr>
                                                <th
                                                    className="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7"
                                                    style={{ width: "5%" }}
                                                >
                                                    S.No
                                                </th>
                                                <th
                                                    className="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7"
                                                    style={{ width: "15%" }}
                                                >
                                                    Image
                                                </th>
                                                <th
                                                    className="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7"
                                                    style={{ width: "20%" }}
                                                >
                                                    Name
                                                </th>
                                                <th
                                                    className="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7"
                                                    style={{ width: "15%" }}
                                                >
                                                    Status
                                                </th>
                                                <th
                                                    className="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7"
                                                    style={{ width: "25%" }}
                                                >
                                                    Action
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {equipment.length === 0 ? (
                                                <tr>
                                                    <td colSpan="5" className="text-center py-4 text-secondary">
                                                        No Data Found
                                                    </td>
                                                </tr>
                                            ) : (
                                                equipment.map((user, index) => (
                                                    <tr key={user.id} className="align-middle text-center">
                                                        <td className="text-sm text-secondary">{index + 1}</td>

                                                        <td>
                                                            {user.productImage?.[0]?.image ? (
                                                                <img
                                                                    src={`${BASE_URL}/${user.productImage[0].image}`}
                                                                    alt="Equipment"
                                                                    style={{
                                                                        width: "50px",
                                                                        height: "50px",
                                                                        borderRadius: "50%",
                                                                        objectFit: "cover",
                                                                    }}
                                                                />
                                                            ) : (
                                                                "No Image"
                                                            )}
                                                        </td>

                                                        <td className="text-sm">{user.name}</td>
                                                        <td className="align-middle text-center text-sm">
                                                            <button
                                                                className={`btn btn-sm ${user.status === '1' ? 'bg-gradient-success' : 'bg-gradient-danger'
                                                                    } text-white`}
                                                                onClick={() => handleStatusToggle(user.id)}
                                                            >
                                                                {user.status === '1' ? 'Active' : 'InActive'}
                                                            </button>
                                                        </td>

                                                        <td className="align-middle text-center">
                                                            <div className="d-flex justify-content-center gap-3">
                                                                <button
                                                                    data-tooltip-id="addTip"
                                                                    data-tooltip-content="View Equipment"
                                                                    onClick={() => { handleView(user.id) }}
                                                                    className="text-secondary font-weight-bold text-xs bg-transparent border-0"
                                                                >
                                                                    <Eye size={18} />
                                                                </button>
                                                                <button
                                                                    data-tooltip-id="addTip"
                                                                    data-tooltip-content="Edit Equipment"
                                                                    onClick={() => { handleEdit(user.id) }}
                                                                    className="text-secondary font-weight-bold text-xs bg-transparent border-0"
                                                                >
                                                                    <Edit size={18} />
                                                                </button>
                                                                <button
                                                                    data-tooltip-id="addTip"
                                                                    data-tooltip-content="Delete Equipment"
                                                                    onClick={() => handleDelete(user.id)}
                                                                    className="text-secondary font-weight-bold text-xs bg-transparent border-0"
                                                                    style={{ cursor: "pointer" }}
                                                                >
                                                                    <Trash size={18} />
                                                                </button>

                                                            </div>
                                                        </td>

                                                    </tr>
                                                ))
                                            )}
                                        </tbody>

                                    </table>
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

export default EquipmentList
