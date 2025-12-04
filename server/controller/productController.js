const db = require('../models');
const helper = require('../helper/helper');

module.exports = {
    addProduct: async (req, res) => {
        try {
            const {
                name,
                location,
                category_id,
                daily_price,
                weekly_price,
                monthly_price,
                power,
                depth,
                label_name,
                value
            } = req.body;

            // ------------------ CREATE PRODUCT ------------------
            const addProductInfo = await db.product.create({
                name,
                location,
                category_id,
                daily_price,
                weekly_price,
                monthly_price,
                power,
                depth
            });

            const product_id = addProductInfo.id;

            // ------------------ IMAGE UPLOAD ------------------
            if (req.files && req.files.image) {
                let images = req.files.image;

                if (!Array.isArray(images)) {
                    images = [images];
                }

                const imagePaths = [];

                for (const file of images) {
                    const uploadedPath = await helper.fileUpload(file);
                    imagePaths.push({
                        product_id,
                        image: uploadedPath
                    });
                }

                await db.product_image.bulkCreate(imagePaths);
            }

            // ------------------ LABEL & VALUE CLEANUP ------------------
            const labelNames = Array.isArray(label_name) ? label_name : (label_name ? [label_name] : []);
            const labelValues = Array.isArray(value) ? value : (value ? [value] : []);

            if (labelNames.length > 0 && labelValues.length > 0) {

                const labelMap = {};

                labelNames.forEach((label, index) => {
                    if (!labelMap[label]) labelMap[label] = [];
                    labelMap[label].push(labelValues[index]);
                });

                for (const [label, values] of Object.entries(labelMap)) {
                    const createdLabel = await db.label.create({
                        product_id,
                        label_name: label
                    });

                    const valueRows = values.map(val => ({
                        product_id,
                        label_id: createdLabel.id,
                        value: val
                    }));

                    await db.label_value.bulkCreate(valueRows);
                }
            }

            return res.status(200).json({
                success: true,
                message: "Product added successfully",
                product: addProductInfo
            });

        } catch (error) {
            console.error("Error in adding product:", error);
            return res.status(500).json({
                success: false,
                message: "Unable to add product",
                error: error.message
            });
        }
    },
    getProduct: async (req, res) => {
        try {
            const { id } = req.params;

            const product = await db.product.findOne({
                where: { id: id },
                include: [
                    { model: db.category, as: "category" },
                    { model: db.product_image, as: "productImage" },
                    { model: db.label, as: "productLabel" },
                    { model: db.label_value, as: "productLabelValue" },
                ]
            });
            if (!product) {
                return res.status(404).json({
                    message: 'Product not found'
                });
            }

            return res.json(product);

        } catch (error) {
            console.log(error, "error in getting product")
            return res.status(500).json({ success: false, message: "unable to get product" })
        }
    },
    getProductList: async (req, res) => {
        try {
            const data = await db.product.findAll({
                include: [
                    { model: db.category, as: "category" },
                    { model: db.product_image, as: "productImage" },
                    { model: db.label, as: "productLabel" },
                    { model: db.label_value, as: "productLabelValue" }
                ],
                order: [['id', "DESC"]]
            });
            return res.json(data)

        } catch (error) {
            console.log(error, "error in getting product list");
            return res.status(500).json({ success: false, message: "unable to get product List" })
        }
    },
    deleteProduct: async (req, res) => {
        try {
            const { id } = req.params;
            const user = await db.product.findOne({
                where: { id: id }
            })

            await db.product.destroy({
                where: { id: user.id }
            })

            return res.json({
                message: 'product deleted Successfully'
            })

        } catch (error) {
            console.log(error, 'error in deleting the product');
            return res.status(500).json({ success: false, message: "Unable to delete the product" })
        }
    },
    updateProductStatus: async (req, res) => {
        try {
            const { id } = req.params;
            const user = await db.product.findOne({
                where: { id: id },
            });

            if (!user) {
                return res.status(404).json({ message: "Category not found" });
            }

            const newStatus = user.status == '0' ? '1' : '0';

            await db.product.update({ status: newStatus }, { where: { id: id } });

            return res.json({
                message: 'Status updated successfully',
                status: newStatus,
            });

        } catch (error) {
            console.log(error, "error in updating status");
        }
    },
editProduct: async (req, res) => {
    try {
        const { id } = req.params;

        const {
            name,
            location,
            category_id,
            daily_price,
            weekly_price,
            monthly_price,
            power,
            depth,
            label_id,       // <-- GET THESE NEW
            label_name,
            value,
        } = req.body;

        const product = await db.product.findOne({ where: { id } });
        if (!product) {
            return res.status(404).json({ message: "product not found" });
        }

        // ---------------- UPDATE PRODUCT ----------------
        await db.product.update(
            {
                name,
                location,
                category_id,
                daily_price,
                weekly_price,
                monthly_price,
                power,
                depth,
            },
            { where: { id } }
        );

        // ---------------- HANDLE IMAGE UPLOAD ----------------
        if (req.files && req.files.image) {
            let files = req.files.image;
            if (!Array.isArray(files)) files = [files];

            for (const file of files) {
                const uploadedPath = await helper.fileUpload(file);
                await db.product_image.create({
                    product_id: id,
                    image: uploadedPath,
                });
            }
        }

        // ---------------- HANDLE LABELS ----------------

        let labelIds = Array.isArray(label_id) ? label_id : [label_id];
        let labelNames = Array.isArray(label_name) ? label_name : [label_name];
        let labelValues = Array.isArray(value) ? value : [value];

        // Parse labelValues (JSON strings)
        labelValues = labelValues.map(v => JSON.parse(v));

        // Fetch existing labels
        const existing = await db.label.findAll({
            where: { product_id: id },
        });

        const incomingIds = labelIds.map(String);

        // ---------------- DELETE REMOVED LABELS ----------------
        for (const oldLbl of existing) {
            if (!incomingIds.includes(String(oldLbl.id))) {
                await db.label_value.destroy({ where: { label_id: oldLbl.id } });
                await db.label.destroy({ where: { id: oldLbl.id } });
            }
        }

        // ---------------- UPSERT LABELS ----------------
        for (let i = 0; i < labelIds.length; i++) {
            const incomingId = labelIds[i];
            const text = labelNames[i];
            const values = labelValues[i];

            let lbl;

            // If incoming ID is numeric → update old label
            if (!isNaN(incomingId)) {
                lbl = await db.label.findOne({ where: { id: incomingId } });

                if (lbl) {
                    await db.label.update(
                        { label_name: text },
                        { where: { id: incomingId } }
                    );
                }
            }

            // If no label found → create new
            if (!lbl) {
                lbl = await db.label.create({
                    product_id: id,
                    label_name: text,
                });
            }

            // Replace all values
            await db.label_value.destroy({ where: { label_id: lbl.id } });

            const rows = values.map(v => ({
                product_id: id,
                label_id: lbl.id,
                value: v
            }));

            await db.label_value.bulkCreate(rows);
        }

        return res.status(200).json({ message: "product updated successfully" });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "something went wrong" });
    }
},

    deleteProductImage: async (req, res) => {
        try {
            const { id } = req.params;
            const user = await db.product_image.findOne({ where: { id } })

            if (!user) {
                return res.status(404).json({ message: 'product image not found' })
            }

            await db.product_image.destroy({ where: { id } });

            return res.json({
                message: "Image deleted successfully",
                deleted_id: id
            });

        } catch (error) {
            console.log(error, 'errror in deleting the prodcut image')
        }
    }

}