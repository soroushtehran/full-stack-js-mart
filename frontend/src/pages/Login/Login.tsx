import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { useUserContext } from "../../contexts/User/UserContex";
import { userInitialState } from "../../contexts/User/userReducer";

const Login: React.FC = () => {
    const navigate = useNavigate();
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const { data, loading, error, fetchData } = useFetch();
    const { state: userData, dispatch } = useUserContext()

    useEffect(() => {
        if (userData?.user?.username) {
            navigate('/')
        }
    }, [userData]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        await fetchData('auth/Login', { identifier, password }, 'POST');
    }

    useEffect(() => {
        if (data) {
            dispatch({
                type: 'SET_USER_DATA',
                payload: data ?? { ...userInitialState }
            })
        }
    }, [data]);

    return (
        <div style={styles.container}>
            <form style={styles.form} onSubmit={handleLogin}>
                <h2 style={styles.title}>Login</h2>

                <input
                    type="text"
                    placeholder="Email or Username"
                    style={styles.input}
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    style={styles.input}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <p>
                    {error && <span style={{ color: "red" }}>{error}</span>}
                </p>

                <button style={styles.button} type="submit">
                    Login
                </button>
                <p style={styles.bottomText}>
                    Don't have an account? <Link to="/signup" style={styles.signupLink}>Sign Up</Link>
                </p>
            </form>
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "80vh",
        padding: "20px",
    },
    form: {
        width: "100%",
        maxWidth: "350px",
        backgroundColor: "#fff",
        padding: "25px",
        borderRadius: "10px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
    },
    title: {
        textAlign: "center",
        marginBottom: "10px",
    },
    input: {
        padding: "12px",
        borderRadius: "6px",
        border: "1px solid #ccc",
        fontSize: "1rem",
    },
    button: {
        padding: "12px",
        backgroundColor: "#2563eb",
        border: "none",
        borderRadius: "6px",
        color: "#fff",
        cursor: "pointer",
        fontWeight: "bold",
        transition: "0.2s",
    },
    bottomText: {
        fontSize: "0.9rem",
        textAlign: "center",
        marginTop: "10px",
        color: "#555",
    },
    signupLink: {
        color: "#2563eb",
        fontWeight: "bold",
        textDecoration: "none",
        marginLeft: "5px",
    }
};

export default Login;
