import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import { Edit, Trash, Eye } from 'react-feather'
import { axiosInstance } from '../Config';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import ResponsivePagination from 'react-responsive-pagination';
import { Tooltip } from 'react-tooltip';

const FaqList = () => {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const totalPages = Math.ceil(users.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = users.slice(indexOfFirstItem, indexOfLastItem);
    const handleAdd = () => {
        navigate('/addFaq')
    }
    const fetchData = async () => {
        try {
            const res = await axiosInstance.get("/getAllfaq");
            setUsers(res.data);

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }
    useEffect(() => {
        fetchData();

    }, [])
    const handleView = (id) => {
        navigate(`/viewFaq/${id}`)
    }
    const handleUpdate = (id) => {
        navigate(`/updateFaq/${id}`)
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
                        await axiosInstance.post(`/deleteFaq/${id}`);

                        setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));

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
    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="card my-4">
                            <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                                <div className="bg-gradient-dark shadow-dark border-radius-lg pt-3 pb-2 d-flex justify-content-between align-items-center px-3">
                                    <h6 className="text-white text-capitalize m-0">FAQ List</h6>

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
                                    <table className="table align-items-center text-center mb-0" style={{ tableLayout: "fixed" }}>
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
                                                    style={{ width: "20%" }}
                                                >
                                                    Question
                                                </th>
                                                <th
                                                    className="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7"
                                                    style={{ width: "20%" }}
                                                >
                                                    Answer
                                                </th>
                                                <th
                                                    className="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7"
                                                    style={{ width: "20%" }}
                                                >
                                                    Action
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {currentItems.map((user, index) => {
                                                return (
                                                    <tr key={user.id}>
                                                        <td className="align-middle text-center">
                                                            <p className="text-xs text-secondary mb-0 ml-3">{(currentPage - 1) * itemsPerPage + (index + 1)}</p>
                                                        </td>
                                                        <td>
                                                            <p
                                                                className="text-xs text-secondary mb-0"
                                                                style={{
                                                                    whiteSpace: "nowrap",
                                                                    overflow: "hidden",
                                                                    textOverflow: "ellipsis",
                                                                    width: "100%",
                                                                    display: "block",
                                                                }}
                                                            >
                                                                {user.question}
                                                            </p>
                                                        </td>


                                                        <td>
                                                            <p
                                                                className="text-xs text-secondary mb-0"
                                                                style={{
                                                                    whiteSpace: "nowrap",
                                                                    overflow: "hidden",
                                                                    textOverflow: "ellipsis",
                                                                    width: "100%",
                                                                    display: "block",
                                                                }}
                                                            >
                                                                {user.answer}
                                                            </p>
                                                        </td>

                                                        <td className="align-middle text-center">
                                                            <div className="d-flex justify-content-center gap-3">
                                                                <button
                                                                    data-tooltip-id="addTip"
                                                                    data-tooltip-content="View Category"
                                                                    onClick={() => { handleView(user.id) }}
                                                                    className="text-secondary font-weight-bold text-xs bg-transparent border-0"
                                                                >
                                                                    <Eye size={18} />
                                                                </button>
                                                                <button
                                                                    data-tooltip-id="addTip"
                                                                    data-tooltip-content="Edit Category"
                                                                    onClick={() => { handleUpdate(user.id) }}
                                                                    className="text-secondary font-weight-bold text-xs bg-transparent border-0"
                                                                >
                                                                    <Edit size={18} />
                                                                </button>
                                                                <button
                                                                    data-tooltip-id="addTip"
                                                                    data-tooltip-content="Delete Category"
                                                                    onClick={() => handleDelete(user.id)}
                                                                    className="text-secondary font-weight-bold text-xs bg-transparent border-0"
                                                                    style={{ cursor: "pointer" }}
                                                                >
                                                                    <Trash size={18} />
                                                                </button>

                                                            </div>
                                                        </td>
                                                    </tr>
                                                )
                                            })}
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
        </>
    )
}

export default FaqList
