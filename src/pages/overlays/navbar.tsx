import { useState, useEffect } from "react";
import { Box, Button, Typography, Avatar, Menu, MenuItem } from "@mui/material";
import { useNavigate } from "react-router-dom";

type User = {
    _id: string,
    employee_id: string,
    first_name: string,
    last_name: string,
    dob: string,
    email: string,
    pwd: string,
    role: string,
    created_at: string
}

export default function Navbar() {

    const [anchorEl, setAnchorEl] = useState(null);
    const navigate = useNavigate();
    const open = Boolean(anchorEl);
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const user = sessionStorage.getItem('user');
        if (user && user.length > 0) {
            const parsedData:any = JSON.parse(user?? "");
            if(parsedData && parsedData.data){
                setUser(parsedData.data);
            }
        }
        console.log("userProfile: ", JSON.parse(user ?? ""));
    }, []);

    const handleMenuOpen = (event: any) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        handleMenuClose();
        navigate('/');
        console.log("Logout clicked");

        // logout logic here
        // localStorage.clear()
        // navigate("/")
    };
    console.log("user: ", user);
    return (
        <div
            style={{
                backgroundColor: "blueviolet",
                height: 70,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 20px",
            }}
        >

            {/* Left Navigation */}
            {user && user.role === 'super-admin' &&
                <Box
                    sx={{
                        display: "flex",
                        gap: "20px",
                        alignItems: "center"
                    }}
                >

                    <Button
                        sx={{ color: "white" }}
                        href="/dashboard/view-org"
                        variant="text"
                    >
                        <Typography variant="button">
                            View Orgs
                        </Typography>
                    </Button>

                    <Button
                        sx={{ color: "white" }}
                        href="/dashboard/create-org"
                        variant="text"
                    >
                        <Typography variant="button">
                            Create Org
                        </Typography>
                    </Button>
                </Box>
            }

            {/* Right Profile Section */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginLeft: "auto"
                }}
            >
                {user && user.role === 'super-admin' ?
                    <Typography
                        sx={{
                            color: "white",
                            fontWeight: 500
                        }}
                    >
                        Super Admin
                    </Typography>
                    :
                    <div style={{ flex: 'column' }}>
                        <Typography
                            sx={{
                                color: "white",
                                fontWeight: 500
                            }}
                        >
                            {user?.first_name + ' ' + user?.last_name}
                        </Typography>
                        <span>{user?.role}</span>
                    </div>
                }

                <Avatar
                    onClick={handleMenuOpen}
                    sx={{
                        bgcolor: "white",
                        color: "blueviolet",
                        fontWeight: "bold",
                        cursor: "pointer"
                    }}
                >
                    S
                </Avatar>

                <Menu
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleMenuClose}
                >

                    <MenuItem onClick={handleLogout}>
                        Log-Out
                    </MenuItem>

                </Menu>

            </Box>

        </div>
    );
}