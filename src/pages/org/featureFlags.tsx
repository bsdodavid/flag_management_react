import { useState } from "react";
import {
    CardContent,
    Typography,
    Button,
    Checkbox,
    FormControlLabel,
    FormGroup
} from "@mui/material";
import NotifyUsers from "../overlays/snackbar";

export default function PermissionFlags() {
    const UPDATE_FLAG_API = `${import.meta.env.VITE_API_BASE_URL}/utility/update-key`;
    const [selectedPermission, setSelectedPermission] = useState<string[]>([]);
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [message, setMessage] = useState<string>("");

    const handleSubmit = async () => {
        const user = sessionStorage.getItem('user');
        let userEmail = '';
        if (user) {
            const parsedUser = JSON.parse(user);
            if(parsedUser.data && parsedUser.data.email){
                userEmail = parsedUser.data.email;
            }
        }
        const response: any = await fetch(UPDATE_FLAG_API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                feature_keys: selectedPermission,
                user_email: userEmail
            }),
        })
        const res = await response.json();
        console.log("res: ", res);
        if(res){
            if(res.success && res.message){
                setMessage(res.message);
                setIsOpen(true);
            }
        }
    };

    const handleSnackBarClose = () => {
        setIsOpen(false);
    };

    return (
        <>
            <CardContent>
                <Typography
                    variant="h6"
                    gutterBottom
                >
                    Select Permission
                </Typography>

                <FormGroup>

                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={selectedPermission.includes("f_k_create")}
                                onChange={(e) => {
                                    if (e.target.checked) {
                                        setSelectedPermission([
                                            ...selectedPermission,
                                            "f_k_create"
                                        ]);

                                    } else {
                                        setSelectedPermission(
                                            selectedPermission.filter(
                                                (item) => item !== "f_k_create"
                                            )
                                        );
                                    }
                                }}
                            />
                        }
                        label="Create"
                    />

                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={selectedPermission.includes("f_k_update")}
                                onChange={(e) => {

                                    if (e.target.checked) {

                                        setSelectedPermission([
                                            ...selectedPermission,
                                            "f_k_update"
                                        ]);

                                    } else {

                                        setSelectedPermission(
                                            selectedPermission.filter(
                                                (item) => item !== "f_k_update"
                                            )
                                        );
                                    }
                                }}
                            />
                        }
                        label="Update"
                    />

                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={selectedPermission.includes("f_k_delete")}
                                onChange={(e) => {

                                    if (e.target.checked) {

                                        setSelectedPermission([
                                            ...selectedPermission,
                                            "f_k_delete"
                                        ]);

                                    } else {

                                        setSelectedPermission(
                                            selectedPermission.filter(
                                                (item) => item !== "f_k_delete"
                                            )
                                        );
                                    }
                                }}
                            />
                        }
                        label="Delete"
                    />
                </FormGroup>

                <Button
                    variant="contained"
                    fullWidth
                    sx={{
                        mt: 2,
                        backgroundColor: "blueviolet"
                    }}
                    onClick={handleSubmit}
                >
                    Submit
                </Button>
            </CardContent>
            <NotifyUsers message={message} isOpen={isOpen} severity="info" handleClose={handleSnackBarClose}/>
        </>
    );
}