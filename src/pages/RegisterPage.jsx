import React, { useState } from "react";
import { registerUser } from "../services/authService";

const RegisterPage = ({ onNavigate }) => {

    const [formData, setFormData] = useState({
        name:"",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            alert("Please fill all fields");
            return;
        }

        try {
            const data = await registerUser(formData);

            // ✅ Save token
            localStorage.setItem("token", data.token);

            console.log(data.msg, data);

            // ✅ Navigate to home
            onNavigate("home");

        } catch (error) {
            console.log("FULL ERROR:", error);

            if (error.response) {
                const status = error.response.status;
                const message = error.response.data?.msg;

                if (status === 404 || message === "User Not Found!") {
                    alert("User not found! Redirecting to Register...");
                    onNavigate("register");
                } else if (status === 401) {
                    alert("Wrong password!");
                } else {
                    alert(message || "Login failed");
                }
            } else {
                alert("Server not responding");
            }
        }
    };

    return (
        <div className="p-8 mt-20">
            <p className="text-center text-2xl font-bold">Register</p>

            <form className="mt-6" onSubmit={handleSubmit}>

                <div className="mt-2">
                    <label>Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full p-2 border"
                    />
                </div>
                <div className="mt-2">
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full p-2 border"
                    />
                </div>

                <div className="mt-4">
                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full p-2 border"
                    />
                </div>

                <button className="w-full mt-4 bg-violet-400 p-2">
                    Register
                </button>
            </form>

            <p className="text-center mt-4">
                Already have an account?{" "}
                <span
                    className="text-blue-500 cursor-pointer"
                    onClick={() => onNavigate("register")}
                >
                    Sign in
                </span>
            </p>
        </div>
    );
};

export default RegisterPage;