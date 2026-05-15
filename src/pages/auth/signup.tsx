import { useState } from "react";
import NotifyUsers from "../overlays/snackbar";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
    const SIGN_USER_API = `${import.meta.env.VITE_API_BASE_URL}/auth/sign-up`;
    const initForm = {
        employee_id: "",
        first_name: "",
        last_name: "",
        dob: "",
        email: "",
        pwd: "",
        role: ""
    }
    const [formData, setFormData] = useState(initForm);
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [message, setMessage] = useState<string>("");
    const navigate = useNavigate();

    const handleChange = (e: any) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        const response = await fetch(SIGN_USER_API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        })

        const res = await response.json();
        if (res) {
            if (res.success) {
                console.log("sign-up response:", res);
                if (res.message && res.message.length > 0) {
                    setMessage(`${res.message} login to continue`);
                    setIsOpen(true);
                }
                setFormData(initForm);
            } else if (!res.success) {
                if (res.message && res.message.length > 0) {
                    setMessage(res.message);
                    setIsOpen(true);
                }
            }
        }

    };

    const handleSnackBarClose = () => {
        setIsOpen(false);
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                flexDirection:'column',
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#f4f4f4",
                padding: "20px"
            }}
        >
            <form
                onSubmit={handleSubmit}
                style={{
                    width: "400px",
                    padding: "30px",
                    backgroundColor: "white",
                    borderRadius: "10px",
                    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "15px"
                }}
            >
                <h2 style={{ textAlign: "center" }}>
                    Sign Up
                </h2>

                <input
                    type="text"
                    name="employee_id"
                    placeholder="Employee ID"
                    value={formData.employee_id}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />

                <input
                    type="text"
                    name="first_name"
                    placeholder="First Name"
                    value={formData.first_name}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />

                <input
                    type="text"
                    name="last_name"
                    placeholder="Last Name"
                    value={formData.last_name}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />

                <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />

                <input
                    type="password"
                    name="pwd"
                    placeholder="Password"
                    value={formData.pwd}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />

                <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                >

                    <option value="">
                        Select Role
                    </option>

                    <option value="admin">
                        Admin
                    </option>

                    <option value="user">
                        User
                    </option>

                </select>

                <button
                    type="submit"
                    style={{
                        padding: "12px",
                        backgroundColor: "#000",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontSize: "16px"
                    }}
                >
                    Sign-up User
                </button>
                <div 
                    style={{
                        cursor:'pointer'
                    }}
                    onClick={()=>navigate('/login')}
                >
                    Login
                </div>
            </form>
            
            <NotifyUsers message={message} isOpen={isOpen} severity="info" handleClose={handleSnackBarClose} />
        </div>
    );
}

const inputStyle = {
    padding: "12px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px"
};