import {Navigate, Route, Routes} from 'react-router-dom';
import ModelZ from "../pages/ModelZ.tsx";
import ModelXY from "../pages/ModelXY.tsx";

export function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/xy" replace/>}/>
            <Route path="/xy" element={<ModelXY/>}/>
            <Route path="/z" element={<ModelZ/>}/>

        </Routes>
    );
}