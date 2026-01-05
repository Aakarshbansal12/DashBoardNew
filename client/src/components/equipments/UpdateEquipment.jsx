import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { axiosInstance, BASE_URL } from "../Config";
import { toast, ToastContainer } from "react-toastify";
import { v4 as uuid } from "uuid";

const UpdateEquipment = () => {
    const { id } = useParams();
    const [categories, setCategories] = useState([]);
    const [product, setProduct] = useState({
        name: "",
        daily_price: "",
        weekly_price: "",
        monthly_price: "",
        power: "",
        depth: "",
        labels: []
    });

    const [newImages, setNewImages] = useState([]);
    const [previewImages, setPreviewImages] = useState([]);

    const navigate = useNavigate();

    const fetchProduct = async () => {
        try {
            const res = await axiosInstance.get(`/getProduct/${id}`);
            const updatedProduct = mergeLabelsAndValues(res.data);
            setProduct(updatedProduct);
        } catch (error) {
            console.log("Error fetching product", error);
        }
    };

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

    useEffect(() => {
        if (id) fetchProduct();
    }, []);

    const mergeLabelsAndValues = (product) => {
        if (!product) return product;

        const mergedLabels = product.productLabel.map(label => {

            const rawValues = product.productLabelValue
                .filter(v => v.label_id === label.id)
                .map(v => v.value);

            const parsedValues = rawValues.flatMap(v => {
                try {
                    const parsed = JSON.parse(v);
                    return Array.isArray(parsed) ? parsed : [parsed];
                } catch {
                    return [v];
                }
            });

            return {
                uid: label.id,
                label_name: label.label_name,
                values: parsedValues
            };
        });

        return {
            ...product,
            labels: mergedLabels
        };
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !product.name.trim() ||
            !String(product.daily_price).trim() ||
            !String(product.weekly_price).trim() ||
            !String(product.monthly_price).trim() ||
            !String(product.power).trim() ||
            !String(product.depth).trim()
        ) {
            toast.error("All fields are required");
            return;
        }

        for (let lbl of product.labels) {
            if (!String(lbl.label_name).trim()) {
                toast.error("Label name cannot be empty");
                return;
            }

            for (let val of lbl.values) {
                if (!String(val).trim()) {
                    toast.error("Label value cannot be empty");
                    return;
                }
            }
        }


        try {
            const formData = new FormData();

            formData.append("name", product.name);
            formData.append("location", product.location ?? "");
            formData.append("category_id", product.category_id ?? "");
            formData.append("daily_price", product.daily_price);
            formData.append("weekly_price", product.weekly_price);
            formData.append("monthly_price", product.monthly_price);
            formData.append("power", product.power);
            formData.append("depth", product.depth);

            product.labels.forEach((label) => {
                formData.append("label_id", label.uid);
                formData.append("label_name", label.label_name);
                formData.append("value", JSON.stringify(label.values));
            });

            newImages.forEach((img) => {
                formData.append("image", img);
            });

            await axiosInstance.post(`/editProduct/${id}`, formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            toast.success("Equipment updated successfully");
            setTimeout(() => navigate("/equipmentList"), 1000);

        } catch (error) {
            console.log("Error updating product:", error);
        }
    };

    const formatText = (value) => {
        let cleaned = value.replace(/\s+/g, " ");
        cleaned = cleaned.trimStart();            
        return cleaned;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        let updatedValue = value;
        if (["name", "location"].includes(name)) {
            updatedValue = formatText(value);
        }
        if (["daily_price", "weekly_price", "monthly_price", "power", "depth"].includes(name)) {
            updatedValue = value.replace(/[^0-9]/g, "");
        }

        setProduct(prev => ({ ...prev, [name]: updatedValue }));
    };

    const handleLabelNameChange = (index, value) => {
        const cleaned = formatText(value);

        const updatedLabels = [...product.labels];
        updatedLabels[index].label_name = cleaned;

        setProduct({ ...product, labels: updatedLabels });
    };

    const handleRemoveLabel = (labelIndex) => {
        if (product.labels.length === 1) {
            toast.error("At least one label is required");
            return;
        }
        const updated = [...product.labels];
        updated.splice(labelIndex, 1);
        setProduct({ ...product, labels: updated });
    };

    const handleLabelValueChange = (labelIndex, valueIndex, newValue) => {
        const cleaned = formatText(newValue);

        const updated = [...product.labels];
        updated[labelIndex].values[valueIndex] = cleaned;

        setProduct({ ...product, labels: updated });
    };

    const handleRemoveLabelValue = (labelIndex, valueIndex) => {
        const updated = [...product.labels];
        if (updated[labelIndex].values.length > 1) {
            updated[labelIndex].values.splice(valueIndex, 1);
            setProduct({ ...product, labels: updated });
        }
    };

    const handleAddLabelValue = (labelIndex) => {
        const updated = product.labels.map((label, idx) => {
            if (idx === labelIndex) {
                return {
                    ...label,
                    values: [...label.values, ""]   // deep clone values array
                };
            }
            return label;
        });

        setProduct({ ...product, labels: updated });
    };

    const handleAddNewLabel = () => {
        setProduct(prev => ({
            ...prev,
            labels: [
                ...prev.labels,
                { uid: uuid(), label_name: "", values: [""] } 
            ]
        }));
    };
    const handleImageChange = (e) => {
        const selectedFiles = Array.from(e.target.files);

        const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

        const validFiles = selectedFiles.filter(file =>
            allowedTypes.includes(file.type)
        );

        if (validFiles.length !== selectedFiles.length) {
            toast.error("Only PNG, JPEG, and WEBP files are allowed!");
        }

        setNewImages(validFiles);
        setPreviewImages(validFiles.map(file => URL.createObjectURL(file)));
    };


    const handleDeleteOldImage = async (imageId) => {
        try {
            await axiosInstance.post(`/deleteProductImage/${imageId}`);
            toast.success("Image deleted successfully");

            setProduct(prev => ({
                ...prev,
                productImage: prev.productImage.filter(img => img.id !== imageId)
            }));

        } catch (error) {
            toast.error("Failed to delete image");
        }
    };

    const handleRemoveNewImage = (index) => {
        const newFiles = [...newImages];
        const previews = [...previewImages];

        newFiles.splice(index, 1);
        previews.splice(index, 1);

        setNewImages(newFiles);
        setPreviewImages(previews);
    };

    const backBtn = () => {
        navigate('/equipmentList');
    };
    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="card my-4">
                            <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                                <div className="bg-gradient-dark shadow-dark border-radius-lg pt-3 pb-2">
                                    <h6 className="text-white text-capitalize ps-3">Update Equipment</h6>
                                </div>
                            </div>
                            <div className="card-body px-4 pb-4">
                                <form onSubmit={handleSubmit}>
                                    <div className="form-group mb-3">
                                        <label
                                            className="col-form-label fw-bold"
                                            style={{ minWidth: "125px", textAlign: "left" }}
                                        >
                                            Select Category
                                        </label>

                                        <select
                                            className="form-control border border-dark border-opacity-75 p-2"
                                            style={{ width: "100%" }}
                                            value={product.category_id}
                                            onChange={(e) =>
                                                setProduct({ ...product, category_id: e.target.value })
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
                                    <div className="form-group mb-3">
                                        <label htmlFor="staticEmail" className="col-form-label fw-bold">Product Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            className="form-control border border-dark border-opacity-75 ps-3"
                                            id="staticEmail"
                                            maxLength={50}
                                            value={product?.name}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="row">
                                        <div className="col-md-4">
                                            <div className="form-group mb-3">
                                                <label htmlFor="startDate" className="col-form-label fw-bold">Price Per Day</label>
                                                <input
                                                    type="text"
                                                    name="daily_price"
                                                    className="form-control border border-dark border-opacity-75 ps-3"
                                                    id="startDate"
                                                    value={product?.daily_price}
                                                    onChange={handleInputChange}
                                                    maxLength={5}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-md-4">
                                            <div className="form-group mb-3">
                                                <label htmlFor="endDate" className="col-form-label fw-bold">Price Per Week</label>
                                                <input
                                                    type="text"
                                                    name="weekly_price"
                                                    className="form-control border border-dark border-opacity-75 ps-3"
                                                    id="endDate"
                                                    value={product?.weekly_price}
                                                    onChange={handleInputChange}
                                                    maxLength={5}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="form-group mb-3">
                                                <label htmlFor="endDate" className="col-form-label fw-bold">Price Per Month</label>
                                                <input
                                                    type="text"
                                                    name="monthly_price"
                                                    className="form-control border border-dark border-opacity-75 ps-3"
                                                    id="endDate"
                                                    value={product?.monthly_price}
                                                    onChange={handleInputChange}
                                                    maxLength={5}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="form-group mb-3">
                                                <label htmlFor="startDate" className="col-form-label fw-bold">Power</label>
                                                <input
                                                    type="text"
                                                    name="power"
                                                    className="form-control border border-dark border-opacity-75 ps-3"
                                                    id="startDate"
                                                    value={product?.power}
                                                    onChange={handleInputChange}
                                                    maxLength={5}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group mb-3">
                                                <label htmlFor="endDate" className="col-form-label fw-bold">Depth</label>
                                                <input
                                                    type="text"
                                                    name="depth"
                                                    className="form-control border border-dark border-opacity-75 ps-3"
                                                    id="endDate"
                                                    value={product?.depth}
                                                    onChange={handleInputChange}
                                                    maxLength={5}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-group mb-3">
                                        <label className="col-form-label fw-bold">Product Images</label>

                                        <div className="d-flex flex-wrap gap-3 mt-2">
                                            {product?.productImage && product.productImage.length > 0 ? (
                                                product.productImage.map((img, index) => (
                                                    <div
                                                        key={index}
                                                        className="position-relative border p-2 rounded"
                                                        style={{ width: "120px", height: "120px" }}
                                                    >
                                                        <img
                                                            src={`${BASE_URL}/${img.image}`}
                                                            alt={`Product ${index}`}
                                                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                                        />

                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-danger position-absolute top-0 end-0"
                                                            style={{ padding: "0px 6px" }}
                                                            onClick={() => handleDeleteOldImage(img.id)}
                                                        >
                                                            ×
                                                        </button>
                                                    </div>
                                                ))
                                            ) : (
                                                <p>No images available</p>
                                            )}
                                        </div>

                                    </div>
                                    <div className="form-group mb-3 ">
                                        <label className="fw-bold ">Upload New Images</label>
                                        <input
                                            type="file"
                                            multiple
                                            className="form-control border border-dark border-opacity-75 px-"
                                            onChange={handleImageChange}
                                            accept="image/jpeg, image/png, image/webp"
                                        />
                                        {previewImages.length > 0 && (
                                            <div className="d-flex flex-wrap gap-3 mt-3">
                                                {previewImages.map((img, index) => (
                                                    <div
                                                        key={index}
                                                        className="position-relative border p-2 rounded"
                                                        style={{ width: "120px", height: "120px" }}
                                                    >
                                                        <img
                                                            src={img}
                                                            alt="Preview"
                                                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                                        />

                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-danger position-absolute top-0 end-0"
                                                            style={{ padding: "0px 6px" }}
                                                            onClick={() => handleRemoveNewImage(index)}
                                                        >
                                                            ×
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                    </div>
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <h5 className="fw-bold">Labels</h5>
                                        <button type="button" className="btn btn-primary" onClick={handleAddNewLabel}>
                                            + Add New Label
                                        </button>
                                    </div>

                                    {product.labels?.map((item, index) => (
                                        <div key={item.uid} className="p-3 mb-3 border rounded">

                                            <div className="d-flex justify-content-between">
                                                <label className="fw-bold">Label Name</label>
                                                <button
                                                    type="button"
                                                    className="btn btn-danger btn-sm"
                                                    disabled={product.labels.length === 1}
                                                    onClick={() => handleRemoveLabel(index)}
                                                >
                                                    Remove Label
                                                </button>
                                            </div>

                                            <input
                                                type="text"
                                                maxLength={20}
                                                className="form-control mb-2 border border-dark"
                                                value={item.label_name}
                                                onChange={(e) => handleLabelNameChange(index, e.target.value)}
                                            />

                                            {/* VALUES */}
                                            <label className="fw-bold">Values</label>

                                            {item.values.map((val, i) => (
                                                <div key={i} className="d-flex gap-2 mb-2">

                                                    <input
                                                        type="text"
                                                        className="form-control border border-dark"
                                                        value={val}
                                                        onChange={(e) =>
                                                            handleLabelValueChange(index, i, e.target.value)
                                                        }
                                                    />

                                                    <button
                                                        type="button"
                                                        className="btn btn-danger"
                                                        disabled={item.values.length === 1}
                                                        onClick={() => handleRemoveLabelValue(index, i)}
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            ))}

                                            <button
                                                type="button"
                                                className="btn btn-primary btn-sm"
                                                onClick={() => handleAddLabelValue(index)}
                                            >
                                                + Add Value
                                            </button>

                                        </div>
                                    ))}

                                    <button type="submit" className="btn bg-gradient-dark text-white mt-3 me-2">
                                        Save Changes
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
            <ToastContainer />
        </>
    )
}

export default UpdateEquipment
