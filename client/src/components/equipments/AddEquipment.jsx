import React, { useEffect } from 'react'
import { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import { axiosInstance, BASE_URL } from '../Config';
import { useNavigate } from 'react-router-dom';

const AddEquipment = () => {
  const [labels, setLabels] = useState([]);
  const [categories, setCategories] = useState([]);
  const [equipment, setEquipment] = useState({
    name: "",
    location: "",
    daily_price: "",
    weekly_price: "",
    monthly_price: "",
    power: "",
    depth: "",
    category_id: "",
    image: [],
    preview: []
  })

  const fetchCategories = async () => {
    try {
      const res = await axiosInstance.get("/getAllCategory");
      setCategories(res.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };
  useEffect(() => {
    fetchCategories();
  }, []);

  const navigate = useNavigate();


  const handleChange = (e) => {
    const { name, value } = e.target;

    let sanitizedValue = value;

    if (name === "name" || name === "location") {
      sanitizedValue = value
        .trim()
        .replace(/\s{2,}/g, ' '); 
    }
    if (
      name === "daily_price" ||
      name === "weekly_price" ||
      name === "monthly_price" ||
      name === "depth" ||
      name === "power"
    ) {
      sanitizedValue = value
        .replace(/[^0-9.]/g, "")     // keep digits + decimal
        .replace(/(\..*)\./g, "$1"); // allow only one decimal point
    }

    setEquipment((prevData) => ({
      ...prevData,
      [name]: sanitizedValue,
    }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    const validFiles = [];
    const previews = [];

    files.forEach((file) => {
      if (!allowedTypes.includes(file.type)) {
        toast.warning(`${file.name} is not allowed! Only PNG, JPEG, WEBP are accepted.`);
        return;
      }

      validFiles.push(file);
      previews.push(URL.createObjectURL(file));
    });

    setEquipment((prevData) => ({
      ...prevData,
      image: validFiles,
      preview: previews
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !equipment.name.trim() ||
      !equipment.image || equipment.image.length === 0 ||
      !equipment.location.trim() ||
      !equipment.daily_price.trim() ||
      !equipment.weekly_price.trim() ||
      !equipment.monthly_price.trim() ||
      !equipment.power.trim() ||
      !equipment.depth.trim()
    ) {
      toast.warning("Please fill in all fields before submitting!");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", equipment.name);
      formData.append("location", equipment.location);
      formData.append("category_id", equipment.category_id);
      formData.append("daily_price", equipment.daily_price);
      formData.append("weekly_price", equipment.weekly_price);
      formData.append("monthly_price", equipment.monthly_price);
      formData.append("power", equipment.power);
      formData.append("depth", equipment.depth);

      equipment.image.forEach((img) => {
        formData.append("image", img);
      });

      labels.forEach((labelObj) => {
        labelObj.values.forEach((val) => {
          formData.append("label_name", labelObj.name);
          formData.append("value", val);
        });
      });


      await axiosInstance.post(`/addProduct`, formData);

      toast.success("Equipment Added Successfully");

      setTimeout(() => {
        navigate("/equipmentList");
      }, 500);

    } catch (error) {
      console.error(error);
      toast.error("Error while adding equipment");
    }
  };

  const addLabel = () => {
    setLabels([...labels, { name: "", values: [""] }]);
  };

  const removeLabel = (index) => {
    const updated = [...labels];
    updated.splice(index, 1);
    setLabels(updated);
  };

  const handleLabelNameChange = (index, value) => {
    const updated = [...labels];
    updated[index].name = value;
    setLabels(updated);
  };

  const handleLabelValueChange = (labelIndex, valueIndex, value) => {
    const updated = [...labels];
    updated[labelIndex].values[valueIndex] = value;
    setLabels(updated);
  };

  const addLabelValue = (index) => {
    const updated = [...labels];
    updated[index].values.push("");
    setLabels(updated);
  };

  const removeLabelValue = (labelIndex, valueIndex) => {
    const updated = [...labels];
    updated[labelIndex].values.splice(valueIndex, 1);

    if (updated[labelIndex].values.length === 0) {
      updated[labelIndex].values.push("");
    }

    setLabels(updated);
  };

  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="card my-4">
              <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                <div className="bg-gradient-dark shadow-dark border-radius-lg pt-3 pb-2">
                  <h6 className="text-white text-capitalize ps-3">Add Equipment</h6>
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
                            Select Category
                          </label>

                          <select
                            className="form-control border border-dark border-opacity-75 p-2"
                            style={{ width: "100%" }}
                            value={equipment.category_id}
                            onChange={(e) =>
                              setEquipment({ ...equipment, category_id: e.target.value })
                            }
                          >
                            <option value="">Select Category</option>

                            {categories.map((cat) => (
                              <option key={cat.id} value={cat.id}>
                                {cat.name}
                              </option>
                            ))}
                          </select>

                        </div>

                        <div className="row mb-4">

                          <div className="col-md-6 d-flex align-items-center  mb-3">
                            <label
                              className="form-label text-dark fw-bold mb-0"
                              style={{ minWidth: "125px", textAlign: "left" }}
                            >
                              Equipment Name
                            </label>

                            <input
                              type="text"
                              name="name"
                              className="form-control border border-dark border-opacity-75 p-2 "
                              style={{ width: "300px" }}
                              onChange={handleChange}
                            />
                          </div>

                          <div className="col-md-6 d-flex align-items-center  mb-3">
                            <label
                              className="form-label text-dark fw-bold mb-0"
                              style={{ minWidth: "110px", textAlign: "left" }}
                            >
                              Location
                            </label>

                            <input
                              type="text"
                              name="location"
                              className="form-control border border-dark border-opacity-75 p-2"
                              style={{ width: "300px" }}
                              onChange={handleChange}
                            />
                          </div>
                        </div>

                        <div className="row mb-4">

                          <div className="col-md-6 d-flex align-items-center  mb-3">
                            <label
                              className="form-label text-dark fw-bold mb-0"
                              style={{ minWidth: "125px", textAlign: "left" }}
                            >
                              Daily Price($)
                            </label>

                            <input
                              type="text"
                              name="daily_price"
                              className="form-control border border-dark border-opacity-75 p-2"
                              style={{ width: "300px" }}
                              value={equipment.daily_price} 
                              onChange={handleChange}
                            />
                          </div>
                          <div className="col-md-6 d-flex align-items-center  mb-3">
                            <label
                              className="form-label text-dark fw-bold mb-0"
                              style={{ minWidth: "110px", textAlign: "left" }}
                            >
                              Weekly Price($)
                            </label>

                            <input
                              type="text"
                              name="weekly_price"
                              className="form-control border border-dark border-opacity-75 p-2"
                              style={{ width: "300px" }}
                              value={equipment.weekly_price}
                              onChange={handleChange}
                            />
                          </div>
                        </div>

                        <div className="row mb-4">
                          <div className="col-md-6 d-flex align-items-center  mb-3">
                            <label
                              className="form-label text-dark fw-bold mb-0"
                              style={{ minWidth: "125px", textAlign: "left" }}
                            >
                              Monthly Price($)
                            </label>

                            <input
                              type="text"
                              name="monthly_price"
                              className="form-control border border-dark border-opacity-75 p-2"
                              style={{ width: "300px" }}
                              value={equipment.monthly_price}
                              onChange={handleChange}
                            />
                          </div>
                          <div className="col-md-6 d-flex align-items-center  mb-3">
                            <label
                              className="form-label text-dark fw-bold mb-0"
                              style={{ minWidth: "110px", textAlign: "left" }}
                            >
                              Power
                            </label>

                            <input
                              type="text"
                              name="power"
                              className="form-control border border-dark border-opacity-75 p-2"
                              style={{ width: "300px" }}
                              value={equipment.power}
                              onChange={handleChange}
                              placeholder='in Kw'
                            />
                          </div>

                        </div>
                        <div className="row mb-4">

                          <div className="col-md-6 d-flex align-items-center  mb-3">
                            <label
                              className="form-label text-dark fw-bold mb-0"
                              style={{ minWidth: "125px", textAlign: "left" }}
                            >
                              Depth
                            </label>

                            <input
                              type="text"
                              name="depth"
                              className="form-control border border-dark border-opacity-75 p-2"
                              style={{ width: "300px" }}
                              value={equipment.depth}
                              onChange={handleChange}
                              placeholder='in meter'
                            />
                          </div>
                        </div>

                        <div className="form-group mb-4 d-flex align-items-center">
                          <label
                            className="form-label text-dark fw-bold mb-0"
                            style={{ minWidth: "125px" }}
                          >
                            Image
                          </label>

                          <div>

                            {equipment.preview.length > 0 && (
                              <div className="mb-2 d-flex gap-3 flex-wrap">
                                {equipment.preview.map((src, index) => (
                                  <img
                                    key={index}
                                    src={src}
                                    alt="Preview"
                                    style={{
                                      width: "120px",
                                      height: "120px",
                                      objectFit: "cover",
                                      borderRadius: "8px",
                                      border: "1px solid #ccc",
                                    }}
                                  />
                                ))}
                              </div>
                            )}
                            <input
                              accept="image/jpeg, image/png, image/webp"
                              multiple
                              type="file"
                              name="image"
                              className="form-control border border-dark border-opacity-75 p-2"
                              style={{ width: "300px" }}
                              onChange={handleFileChange}
                            />
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn btn-dark mt-3 mx-2"
                          onClick={addLabel}
                        >
                          Add Label
                        </button>
                        <button
                          type="submit"
                          className="btn btn-dark mt-3"
                        >
                          Submit
                        </button>
                      </form>

                    </div>
                  </div>
                </div>
              </div>

              {labels.map((label, labelIndex) => (
                <div
                  className="row justify-content-center mt-3 mb-3"
                  key={labelIndex}
                >
                  <div className="col-md-10">
                    <div className="card-body">
                      <div className="d-flex justify-content-center" style={{ width: "100%" }}>
                        <form
                          className="border border-dark border-opacity-75 rounded-4 p-4 shadow-sm w-100"
                          style={{ maxWidth: "1400px" }}
                        >
                          {/* Label Name */}
                          <div className="col-12 d-flex align-items-center mb-3">
                            <label
                              className="form-label text-dark fw-bold mb-0"
                              style={{ minWidth: "125px", textAlign: "left" }}
                            >
                              Label Name
                            </label>

                            <input
                              type="text"
                              className="form-control border border-dark border-opacity-75 p-2"
                              style={{ width: "85%", marginRight: "10px" }}
                              value={label.name}
                              onChange={(e) =>
                                handleLabelNameChange(labelIndex, e.target.value)
                              }
                            />

                            <button
                              className="btn btn-danger"
                              type="button"
                              onClick={() => removeLabel(labelIndex)}
                              style={{ padding: "10px 12px" }}
                            >
                              Remove
                            </button>
                          </div>

                          {/* Label Values */}
                          {label.values.map((val, valueIndex) => (
                            <div
                              className="col-12 d-flex align-items-center mb-3"
                              key={valueIndex}
                            >
                              <label
                                className="form-label text-dark fw-bold mb-0"
                                style={{ minWidth: "125px", textAlign: "left" }}
                              >
                                Label Value
                              </label>

                              <input
                                type="text"
                                className="form-control border border-dark border-opacity-75 p-2"
                                style={{ width: "85%", marginRight: "10px" }}
                                value={val}
                                onChange={(e) =>
                                  handleLabelValueChange(
                                    labelIndex,
                                    valueIndex,
                                    e.target.value
                                  )
                                }
                              />

                              <button
                                className="btn btn-primary"
                                type="button"
                                onClick={() => addLabelValue(labelIndex)}
                                style={{ padding: "10px 12px" }}
                              >
                                Add Value
                              </button>
                              <button
                                className="btn btn-danger"
                                type="button"
                                onClick={() => removeLabelValue(labelIndex, valueIndex)}
                                style={{ padding: "10px 12px" }}
                              >
                                Remove Value
                              </button>
                            </div>

                          ))}
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              ))}


            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  )
}

export default AddEquipment
