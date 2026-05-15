import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { useEffect, useState } from "react"
import NotifyUsers from "../overlays/snackbar";

export default function ViewOrganisation() {
    const FETCH_ORG = `${import.meta.env.VITE_API_BASE_URL}/org/fetch-orgs`;
    type ORG_TYPE = {
        _id: string,
        organisation_name: string,
        domain: string,
        industry_type: string,
        created_at: string,
        feature_key?:""
    }

    const [orgs, setOrgs] = useState<ORG_TYPE[] | []>([]);
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [message, setMessage] = useState<string>("");

    useEffect(()=>{
        fetchOrgs();
    },[])

    const fetchOrgs = async() => {
        const response = await fetch(FETCH_ORG, {
            method:'GET',
            headers:{
                "Content-Type":"application/json"
            }
        })

        const res = await response.json();

        if(res && res.data && res.data.length>0){
            setOrgs(res.data);
        }

        if(!res || (res && res.data && res.data.length==0)){
            setMessage("No organisation details available at the moment!");
            setIsOpen(true);
        }
    }

    const handleSnackBarClose = () => {
        setIsOpen(false);
    };

    return (
        <div style={{ padding: "30px" }}>
            <h2>Organization Data</h2>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Organization Name</TableCell>
                            <TableCell>Domain</TableCell>
                            <TableCell>Industry Type</TableCell>
                            <TableCell>Created At</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {orgs && orgs.length>0 && orgs.map((org) => (
                            <TableRow key={org._id}>
                                <TableCell>
                                    {org.organisation_name}
                                </TableCell>

                                <TableCell>
                                    {org.domain}
                                </TableCell>

                                <TableCell>
                                    {org.industry_type}
                                </TableCell>

                                <TableCell>
                                    {new Date(org.created_at)
                                        .toLocaleString()}
                                </TableCell>

                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <NotifyUsers message={message} isOpen={isOpen} severity="info" handleClose={handleSnackBarClose}/>
        </div>
    );
}