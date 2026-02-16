import { useState } from "react";
import {
    TextField,
    Button,
    Typography,
    Link
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import AuthFormCard from "../Components/AuthFormCard";

function Signup() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmpassword: "",
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });


        if (errors[e.target.name]) {
            setErrors({
                ...errors,
                [e.target.name]: ""
            });
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        if (!formData.confirmpassword) {
            newErrors.confirmpassword = "Confirm Password is Required";
        }
        else if (formData.password != formData.confirmpassword) {
            newErrors.confirmpassword = "Check the password "
        }


        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };


    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const email = formData.email.trim().toLowerCase();

        const userExists = users.find(
            (user) => user.email.toLowerCase() === email
        );

        if (userExists) {
            setErrors({ email: "Email already registered" });
            return;
        }

        const newUser = {
            User_id: Date.now(),
            name: formData.name.trim(),
            email: email,
            password: formData.password,
            Contacts: []
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        navigate("/login");
    };


    return (
        <AuthFormCard title="Sign Up" subtitle="Create your account to continue">
            <form
                noValidate
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: "14px", width: "100%" }}
            >

                <TextField
                    label="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    fullWidth
                    error={!!errors.name}
                    helperText={errors.name}
                    size="small"
                />

                <TextField
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    fullWidth
                    error={!!errors.email}
                    helperText={errors.email}
                    size="small"
                />

                <TextField
                    label="Password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    fullWidth
                    error={!!errors.password}
                    helperText={errors.password}
                    size="small"
                />

                <TextField
                    label="Confirm Password"
                    name="confirmpassword"
                    type="password"
                    value={formData.confirmpassword}
                    onChange={handleChange}
                    fullWidth
                    error={!!errors.confirmpassword}
                    helperText={errors.confirmpassword}
                    size="small"
                />

                <Button
                    variant="contained"
                    type="submit"
                    fullWidth
                    size="large"
                    sx={{ mt: 1, py: 1.2 }}
                >
                    Sign Up
                </Button>

                <Typography variant="body2" textAlign="center" sx={{ mt: 2 }}>
                    Already have an account?{" "}
                    <Link
                        component="button"
                        variant="body2"
                        type="button"
                        onClick={() => navigate("/login")}
                        sx={{ cursor: "pointer" }}
                    >
                        Login here
                    </Link>
                </Typography>
            </form>
        </AuthFormCard>
    );
}

export default Signup;
