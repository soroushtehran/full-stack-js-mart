
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../../components/Admin/Sidebar";
import AdminHeader from "../../components/Admin/AdminHeader";
import { useEffect } from "react";
import { useUserContext } from "../../contexts/User/UserContex";

const AdminLayout = () => {
    const { state } = useUserContext()
    const navigate = useNavigate()

    useEffect(() => {
        if (state.user.role !== 'ADMIN') {
            navigate('/')
        }
    }, [state]);


    return (
        <div style={styles.container}>
            <Sidebar />
            <div style={styles.main}>
                <AdminHeader />
                <div style={styles.content}>
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        display: "flex",
        minHeight: "100vh",
    },
    main: {
        flex: 1,
        backgroundColor: "#f5f6fa",
    },
    content: {
        padding: "20px",
    },
};

export default AdminLayout;
