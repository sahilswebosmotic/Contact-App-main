
import { useState } from "react";
import {
    TextField,
    Button,
    Typography,
    Link
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import AuthFormCard from "../Components/AuthFormCard";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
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

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const emailUser = users.find(user => user.email === formData.email);

        if (!emailUser) {
            setErrors({
                email: "Email is not registered"
            });
            navigate("/");
            return;
        }

        if (emailUser.password !== formData.password) {
            setErrors({
                password: "Incorrect password"
            });
            return;
        }

        localStorage.setItem("currentUser", JSON.stringify(emailUser));

        navigate("/dashboard");
    };

    return (
        <AuthFormCard title="Login" subtitle="Welcome back, please sign in">
            <form
                noValidate
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: "14px", width: "100%" }}
            >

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

                <Button variant="contained" type="submit" fullWidth size="large" sx={{ mt: 1, py: 1.2 }}>
                    Login
                </Button>

                <Typography variant="body2" textAlign="center" sx={{ mt: 2 }}>
                    New user?{" "}
                    <Link
                        component="button"
                        variant="body2"
                        type="button"
                        onClick={() => navigate("/")}
                        sx={{ cursor: "pointer" }}
                    >
                        Create account
                    </Link>
                </Typography>
            </form>
        </AuthFormCard>
    );
}

export default Login;