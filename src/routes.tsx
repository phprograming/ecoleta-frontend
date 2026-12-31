import { BrowserRouter, Route, Routes } from 'react-router';

import Home from './pages/Home';
import CreatePoint from './pages/CreatePoint';
import ViewPoint from './pages/ViewPoint';

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/create-point" element={<CreatePoint />} />
                <Route path="/view-point" element={<ViewPoint />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes;
