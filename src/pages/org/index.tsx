import Navbar from '../overlays/navbar';
import { Outlet } from "react-router-dom";
import { useDispatch, useSelector} from "react-redux";
import type { RootState } from '../../store';

export default function Dashboard() {
    
    return (
        <>
            <Navbar/>
            {/* <Routes>
                <Route path="/create-org" element={<CreateOrganization/>} />
                <Route path="/view-org" element={<ViewOrganisation/>} />
            </Routes> */}
            <div style={{ padding: "20px" }}>
                <Outlet />
            </div>
        </>
    )
}