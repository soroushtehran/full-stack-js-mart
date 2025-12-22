import { useEffect } from "react";
import { useUserContext } from "../../contexts/User/UserContex";

// src/pages/admin/Dashboard.tsx
const Dashboard = () => {
    const { state } = useUserContext()

    useEffect(() => {
        const fetchDashboard = async () => {
            await fetch('http://localhost:5000/admin/dashboard/', {
                method: 'GET',
                headers: {
                    Athurization: `Bearer ${state?.accessToken}`
                }
            })
        }

        fetchDashboard()
    }, []);



    return (
        <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome to admin panel 👋</p>
        </div>
    );
};

export default Dashboard;
