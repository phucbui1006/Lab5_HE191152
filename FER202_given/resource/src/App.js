import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import List from './components/List';
import Detail from './components/Detail';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<List />} />
                <Route path="/employee/detail/:id" element={<Detail/>} />
            </Routes>
        </BrowserRouter>
    )
}

export default App;