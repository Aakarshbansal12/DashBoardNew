import React from 'react'
import { useState } from 'react';
import { axiosInstance } from '../Config';
import { useEffect } from 'react';
import { Edit, Trash, Eye } from 'react-feather'
import { toast, ToastContainer } from 'react-toastify';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import ResponsivePagination from 'react-responsive-pagination';

const BookingList = () => {
  const [booking, setBooking] = useState([]);
  const [isToastVisible, setToastVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(booking.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = booking.slice(indexOfFirstItem, indexOfLastItem);

  const navigate = useNavigate();
  const fetchData = async () => {
    try {
      const res = await axiosInstance.get("/getAllBooking");
      setBooking(res.data);

    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  useEffect(() => {
    fetchData();
  }, [])

  const handleStatusToggle = async (id) => {
    try {
      const res = await axiosInstance.post(`/updateBookingStatus/${id}`, {},);

      if (res.data && res.data.status !== undefined) {
        setBooking((prevData) =>
          prevData.map((user) =>
            user.id === id ? { ...user, status: String(res.data.status) } : user
          )
        );

        if (!isToastVisible) {
          setToastVisible(true);
          toast.success("Booking Status Updated Successfully", {
            onClose: () => setToastVisible(false),
          });
        }
      }
    } catch (error) {
      console.error('Error in handleStatusToggle:', error);
    }
  };
  const handleView = (id) => {
    navigate(`/viewBooking/${id}`);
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
            await axiosInstance.post(`/deleteBooking/${id}`);

            setBooking((prevUsers) => prevUsers.filter((user) => user.id !== id));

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
                <div className="bg-gradient-dark shadow-dark border-radius-lg pt-3 pb-2">
                  <h6 className="text-white text-capitalize ps-3">Bookings</h6>
                </div>
              </div>
              <div className="card-body px-0 pb-2">
                <div className="table-responsive p-0">
                  <table className="table align-items-center mb-0 w-100">
                    <thead>
                      <tr>
                        <th className="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 w-10 ps-2">
                          S.no
                        </th>
                        <th className=" text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 w-25">
                          Product name
                        </th>
                        <th className=" text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 w-25 ps-2">
                          Booking Code
                        </th>
                        <th className="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 w-20 ps-2">
                          Status
                        </th>
                        <th className="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 w-20 ps-2">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentItems.map((user, index) => {
                        return (
                          <tr key={user.id}>
                            <td className="align-middle text-center">
                              <p className="text-xs text-secondary mb-0 ml-3">
                                {(currentPage - 1) * itemsPerPage + (index + 1)}
                              </p>
                            </td>
                            <td className="align-middle text-center">
                              <p className="text-xs text-secondary mb-0">{user?.bookingProduct?.name}</p>
                            </td>
                            <td className="align-middle text-center">
                              <p className="text-xs text-secondary mb-0">{user?.booking_code}</p>
                            </td>
                            <td className="align-middle text-center text-sm">
                              <button
                                className={`btn btn-sm ${user.status === '1' ? 'bg-gradient-success' : 'bg-gradient-danger'
                                  } text-white`}
                                onClick={() => handleStatusToggle(user.id)}
                              >
                                {user.status === '1' ? 'Online' : 'Offline'}
                              </button>
                            </td>

                            <td className="align-middle text-center">
                              <div className="d-flex justify-content-center gap-3">
                                <button
                                  onClick={() => { handleView(user.id) }}
                                  className="text-secondary font-weight-bold text-xs bg-transparent border-0"
                                >
                                  <Eye size={18} />
                                </button>

                                <button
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
      <ToastContainer />
    </>
  )
}

export default BookingList
