import { useState } from "react";
import NotifyUsers from "../overlays/snackbar";

export default function CreateOrganization() {
    const CREATE_ORG_API = `${import.meta.env.VITE_API_BASE_URL}/org/create-org`;
    const initForm = {
        organisation_name: "",
        domain: "",
        industry_type: ""
    };

    const [formData, setFormData] = useState(initForm);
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

        const response = await fetch(CREATE_ORG_API, {
            method:'POST',
            headers: {
                "Content-Type": "application/json",
            },
            body:JSON.stringify(formData)
        })
        
        const res = await response.json();

        if(res && res.success && res.inserted_id){
            console.log("Organisation created successfully!");
            setMessage("Organisation created successfully!");
            setIsOpen(true);
            setFormData(initForm);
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
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#f4f4f4",
                padding: "20px"
            }}
        >
            <form
                onSubmit={handleSubmit}
                style={{
                    width: "420px",
                    backgroundColor: "white",
                    padding: "30px",
                    borderRadius: "10px",
                    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "15px"
                }}
            >
                <h2
                    style={{
                        textAlign: "center",
                        marginBottom: "10px"
                    }}
                >
                    Create Organization
                </h2>

                <input
                    type="text"
                    name="organisation_name"
                    placeholder="Organization Name"
                    value={formData.organisation_name}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />

                <input
                    type="text"
                    name="domain"
                    placeholder="Domain(Ex: bm.com, bizmetric.com)"
                    value={formData.domain}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />

                <input
                    type="text"
                    name="industry_type"
                    placeholder="Industry Type(Ex: SaaS (Software as a Service))"
                    value={formData.industry_type}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />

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
                    Create Organization
                </button>
            </form>
            <NotifyUsers message={message} isOpen={isOpen} severity="info" handleClose={handleSnackBarClose}/>
        </div>
    );
}

const inputStyle = {
    padding: "12px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px"
};