// src/components/admin/Sidebar.tsx
import { NavLink } from "react-router-dom";

const Sidebar = () => {
    return (
        <aside style={styles.sidebar}>
            <h2 style={styles.logo}>Admin Panel</h2>

            <nav style={styles.nav}>
                <NavLink to="/admin" style={styles.link}>
                    Dashboard
                </NavLink>
                <NavLink to="/admin/products" style={styles.link}>
                    Products
                </NavLink>
                <NavLink to="/admin/orders" style={styles.link}>
                    Orders
                </NavLink>
                <NavLink to="/admin/users" style={styles.link}>
                    Users
                </NavLink>
            </nav>
        </aside>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    sidebar: {
        width: "220px",
        backgroundColor: "#111827",
        color: "#fff",
        padding: "20px",
    },
    logo: {
        marginBottom: "30px",
        fontSize: "1.2rem",
    },
    nav: {
        display: "flex",
        flexDirection: "column",
        gap: "15px",
    },
    link: {
        color: "#d1d5db",
        textDecoration: "none",
        fontSize: "0.95rem",
    },
};

export default Sidebar;
