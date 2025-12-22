// src/components/admin/AdminHeader.tsx
const AdminHeader = () => {
    return (
        <header style={styles.header}>
            <h3>Dashboard</h3>
            <span>Admin</span>
        </header>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    header: {
        height: "60px",
        backgroundColor: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 20px",
        borderBottom: "1px solid #e5e7eb",
    },
};

export default AdminHeader;
