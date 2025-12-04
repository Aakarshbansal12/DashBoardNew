import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { axiosInstance, BASE_URL } from "../Config";

const ViewEquipment = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const navigate = useNavigate();

    const fetchProduct = async () => {
        try {
            const res = await axiosInstance.get(`/getProduct/${id}`);
            console.log(res, "thsi kd ms,dcsaca")
            const updatedProduct = mergeLabelsAndValues(res.data);
            setProduct(updatedProduct);
        } catch (error) {
            console.log("Error fetching product", error);
        }
    };

    useEffect(() => {
        if (id) fetchProduct();
    }, []);

    const mergeLabelsAndValues = (product) => {
        if (!product) return product;

        const mergedLabels = product.productLabel.map(label => {
            const values = product.productLabelValue
                .filter(v => v.label_id === label.id)
                .map(v => v.value);

            return {
                label_name: label.label_name,
                values: values
            };
        });

        return {
            ...product,
            labels: mergedLabels
        };
    };

    const backBtn = () => {
        navigate('/equipmentList')
    }
    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="card my-4">
                            <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                                <div className="bg-gradient-dark shadow-dark border-radius-lg pt-3 pb-2">
                                    <h6 className="text-white text-capitalize ps-3">View Equipment</h6>
                                </div>
                            </div>
                            <div className="card-body px-4 pb-4">
                                <div>
                                    <div className="form-group mb-3">
                                        <label htmlFor="staticEmail" className="col-form-label fw-bold">Product Name</label>
                                        <input
                                            type="text"
                                            readOnly
                                            className="form-control border border-dark border-opacity-75 ps-3"
                                            id="staticEmail"
                                            value={product?.name}
                                        />
                                    </div>
                                    <div className="form-group mb-3">
                                        <label htmlFor="staticEmail" className="col-form-label fw-bold">Category Name</label>
                                        <input
                                            type="text"
                                            readOnly
                                            className="form-control border border-dark border-opacity-75 ps-3"
                                            id="staticEmail"
                                            value={product?.category?.name}
                                        />
                                    </div>
                                    <div className="row">
                                        <div className="col-md-4">
                                            <div className="form-group mb-3">
                                                <label htmlFor="startDate" className="col-form-label fw-bold">Price Per Day</label>
                                                <input
                                                    type="text"
                                                    readOnly
                                                    className="form-control border border-dark border-opacity-75 ps-3"
                                                    id="startDate"
                                                    value={product?.daily_price}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-md-4">
                                            <div className="form-group mb-3">
                                                <label htmlFor="endDate" className="col-form-label fw-bold">Price Per Week</label>
                                                <input
                                                    type="text"
                                                    readOnly
                                                    className="form-control border border-dark border-opacity-75 ps-3"
                                                    id="endDate"
                                                    value={product?.weekly_price}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="form-group mb-3">
                                                <label htmlFor="endDate" className="col-form-label fw-bold">Price Per Month</label>
                                                <input
                                                    type="text"
                                                    readOnly
                                                    className="form-control border border-dark border-opacity-75 ps-3"
                                                    id="endDate"
                                                    value={product?.monthly_price}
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
                                                    readOnly
                                                    className="form-control border border-dark border-opacity-75 ps-3"
                                                    id="startDate"
                                                    value={product?.power}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <div className="form-group mb-3">
                                                <label htmlFor="endDate" className="col-form-label fw-bold">Depth</label>
                                                <input
                                                    type="text"
                                                    readOnly
                                                    className="form-control border border-dark border-opacity-75 ps-3"
                                                    id="endDate"
                                                    value={product?.depth}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-group mb-3">
                                        <label className="col-form-label fw-bold">Product Images</label>

                                        <div className="d-flex flex-wrap gap-3 mt-2">
                                            {product?.productImage && product.productImage.length > 0 ? (
                                                product.productImage
                                                    .filter(img => img.product_id === product.id)
                                                    .map((img, index) => (
                                                        <div key={index} className="border p-2 rounded">
                                                            <img
                                                                src={`${BASE_URL}/${img?.image}`}
                                                                alt={`Product ${index}`}
                                                                style={{ width: "120px", height: "120px", objectFit: "cover" }}
                                                            />
                                                        </div>
                                                    ))
                                            ) : (
                                                <p>No images available</p>
                                            )}
                                        </div>
                                    </div>

                                    <ol>
                                        {product && product?.labels?.map((item, index) => (
                                            <li key={index}>
                                                <strong>{item.label_name}</strong>
                                                <ul>
                                                    {item.values.map((val, i) => (
                                                        <li key={i}>{val}</li>
                                                    ))}
                                                </ul>
                                            </li>
                                        ))}
                                    </ol>
                                    <button onClick={backBtn} className="btn bg-gradient-dark text-white mt-3" >
                                        Back
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ViewEquipment
