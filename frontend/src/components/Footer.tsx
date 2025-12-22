// frontend/src/components/Footer.tsx
import React from "react";

const Footer: React.FC = () => {
    return (
        <footer style={styles.footer}>
            <div style={styles.content}>
                <p>&copy; {new Date().getFullYear()} FullStack JS Mart. All rights reserved.</p>
                <div style={styles.social}>
                    <a href="#" style={styles.link}>Facebook</a>
                    <a href="#" style={styles.link}>Twitter</a>
                    <a href="#" style={styles.link}>Instagram</a>
                </div>
            </div>
        </footer>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    footer: {
        backgroundColor: "#1f2937",
        color: "#fff",
        padding: "20px 0",
        marginTop: "20px",
    },
    content: {
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        padding: "0 20px",
    },
    social: {
        display: "flex",
        gap: "15px",
    },
    link: {
        color: "#fff",
        textDecoration: "none",
        fontSize: "0.9rem",
    },
};

export default Footer;
