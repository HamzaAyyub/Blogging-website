import categoryModel from "../models/category.js";
let createCategory = async (req, res) => {
    try {
        let { name, description } = req.body;
        if (!name) {
            return res.status(400).json({ success: false, message: "Name is required" });
        }
        const categoryExists = await categoryModel.findOne({ name });
        if (categoryExists) {
            return res.status(400).json({ success: false, message: "Category already exists" });
        }
        const category = await categoryModel.create({ name, description });
        res.status(201).json({ success: true, category });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
let getAllCategories = async (req, res) => {
    try {
        const categories = await categoryModel.find().sort({ createdAt: -1 });
        res.json({ success: true, categories });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
let getCategoryById = async (req, res) => {
    try {
        const category = await categoryModel.findById(req.params.id);
        if (!category) {
            return res.status(404).json({ success: false, message: "Category not found" });
        }
        res.json({ success: true, category });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
let updateCategory = async (req, res) => {
    try {
        const category = await categoryModel.findById(req.params.id);
        if (!category) {
            return res.status(404).json({ success: false, message: "Category not found" });
        }
        const { name, description } = req.body;
        if (name)
            category.name = name;
        if (description)
            category.description = description;
        await category.save();
        res.json({ success: true, category });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
let deleteCategory = async (req, res) => {
    try {
        const category = await categoryModel.findById(req.params.id);
        if (!category) {
            return res.status(404).json({ success: false, message: "Category not found" });
        }
        await category.deleteOne();
        res.json({ success: true, message: "Category deleted successfully" });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
export { createCategory, getAllCategories, getCategoryById, updateCategory, deleteCategory }