import bcrypt from "bcryptjs";
import userModel from "./models/user.js";
import connectDB from "./config/connection.js";
connectDB().then(() => {
    console.log("Running createAdmin script");
    const createAdmin = async () => {
        try {
            const adminExists = await userModel.findOne({ role: "admin" });
            if (adminExists) {
                console.log("Admin already exists");
                process.exit();
            }
            const hash = await bcrypt.hash("1234567890", 10);
            await userModel.create({
                name: "Admin",
                email: "hamza@gmail.com",
                password: hash,
                role: "admin",
                image: "admin.png",
            });
            console.log("Admin created successfully");
            process.exit();
        }
        catch (err) {
            console.error("Error:", err.message);
            process.exit(1);
        }
    };
    createAdmin();
});
