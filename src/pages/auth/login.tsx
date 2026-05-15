import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginUser } from "../../reducers/userSlice";
import type { AppDispatch } from "../../store";
import NotifyUsers from "../overlays/snackbar";
import axios from "axios";

const LOGIN_USER_API = `${import.meta.env.VITE_API_BASE_URL}/auth/login`;
export default function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const dispatch = useDispatch<AppDispatch>();
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [message, setMessage] = useState<string>("");

    const handleChange = (e:any) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async(e:any) => {
        e.preventDefault();
        // const resp = await dispatch(loginUser(formData)).unwrap().then(res =>{
        //     if(res && res.success){
        //         if(res.message){
        //             setMessage(res.message);
        //             setIsOpen(true);
        //         }
        //         handleNavigation(res.data.role);
        //         console.log("then res: ",res.data.role);
        //         localStorage.setItem('user',JSON.stringify(res.data));
        //     }
        //     console.log("res: ", res);
        // });
        // debugger;
        // console.log("res: ", resp);

        try{
            const response = await axios.post(LOGIN_USER_API, formData);
            debugger;
            if(response && response.data.success){
                handleNavigation(response.data.data.role);
                console.log("then res: ",response.data.role);
                sessionStorage.setItem('user',JSON.stringify(response.data));
                setMessage(response.data.message);
                setIsOpen(true);
            }

        } catch(err:any) {
            console.log(err);
            setMessage(
                    err.response?.data?.message ||
                    "Something went wrong"
                );
            setIsOpen(true);
        }
    };

    const handleNavigation = (role: string) => {
        switch(role){
            case 'admin':
                navigate('/dashboard/f-flags');
                break;
            case 'user':
                navigate('/dashboard/users');
                break;
            case 'super-admin':
                navigate('/dashboard/create-org');
                break;
            default:
                navigate('/');
        }
    }

    const handleSnackBarClose = () => {
        setIsOpen(false);
    };

    return (
        <div
            style={{
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#f4f4f4"
            }}
        >
            <form
                onSubmit={handleSubmit}
                style={{
                    width: "350px",
                    padding: "30px",
                    backgroundColor: "white",
                    borderRadius: "10px",
                    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "15px"
                }}
            >
                <h2 style={{ textAlign: "center" }}>Login</h2>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                        padding: "12px",
                        borderRadius: "5px",
                        border: "1px solid #ccc"
                    }}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    style={{
                        padding: "12px",
                        borderRadius: "5px",
                        border: "1px solid #ccc"
                    }}
                />

                <button
                    type="submit"
                    style={{
                        padding: "12px",
                        backgroundColor: "#000",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer"
                    }}
                >
                    Login
                </button>

                <div
                    style={{
                        cursor: "pointer",
                        color: "purple"
                    }}
                    onClick={() => navigate("/sign-up")}
                >Sign-Up</div>
            </form>
            <NotifyUsers message={message} isOpen={isOpen} severity="info" handleClose={handleSnackBarClose}/>
        </div>
    );
}