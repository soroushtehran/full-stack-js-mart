import React from "react";
import { Link } from "react-router-dom";
import { getTotalItems } from "../contexts/Cart/cartUtils";
import { useCart } from "../contexts/Cart/CartContex";
import { useUserContext } from "../contexts/User/UserContex";

const Header: React.FC = () => {
    const { state } = useCart();
    const { state: userData, dispatch } = useUserContext()
    const totalCount = getTotalItems(state?.items);
    const handleSignOut = () => dispatch({ type: 'DELETE_USER_DATA' });

    return (
        <header style={styles.header}>
            <div style={styles.logo}>
                <Link to="/" style={styles.logoLink}>FullStack JS Mart</Link>
            </div>
            <nav style={styles.nav}>
                <Link to="/" style={styles.navLink}>Home</Link>
                <Link to="/shop" style={styles.navLink}>Shop</Link>
                <Link to="/cart" style={styles.navLink}>Cart
                    {totalCount > 0 && (
                        <span style={styles.badge}>{totalCount}</span>
                    )}
                </Link>
                {userData?.user?.role === 'ADMIN' && <Link to="/admin" style={styles.navLink}>Admin</Link>}
            </nav>
            <div style={styles.user}>
                {userData?.user?.fullname ? <div>
                    {userData?.user?.fullname}
                    <button style={styles.signoutBtn} onClick={handleSignOut}>
                        Sign Out
                    </button>
                </div> :
                    <div>
                        <Link to="/login" style={styles.navLink}>Login</Link> /
                        <Link to="/signup" style={styles.navLink}>Register</Link>
                    </div>
                }
            </div>
        </header>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#1f2937",
        color: "#fff",
    },
    logo: {
        fontSize: "1.5rem",
        fontWeight: "bold",
    },
    logoLink: {
        color: "#fff",
        textDecoration: "none",
    },
    nav: {
        display: "flex",
        gap: "15px",
    },
    navLink: {
        color: "#fff",
        textDecoration: "none",
        fontSize: "1rem",
    },
    badge: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2px 8px",
        fontSize: "12px",
        fontWeight: 600,
        borderRadius: "12px",
        background: "linear-gradient(135deg, #ff4d4d, #ff7a45)",
        color: "white",
        boxShadow: "0 2px 6px rgba(255, 99, 71, 0.35)",
    },
    signoutBtn: {
        background: "#e74c3c",
        color: "#fff",
        border: "none",
        padding: "8px 14px",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "14px",
    },
};

export default Header;
