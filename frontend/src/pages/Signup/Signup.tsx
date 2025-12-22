import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { useUserContext } from "../../contexts/User/UserContex";

interface IFormData {
    username: string;
    fullname: string;
    email: string;
    password: string;
    confirmPassword: string;
}

const initialFormData = {
    username: '',
    fullname: '',
    email: '',
    password: '',
    confirmPassword: '',
}

const Signup: React.FC = () => {

    const [formData, setFormData] = useState<IFormData>(initialFormData)
    const { data, loading, error, fetchData } = useFetch();
    const { state: userData, dispatch } = useUserContext()
    const navigate = useNavigate()

    useEffect(() => {
        if (userData?.user?.username) {
            navigate('/')
        }
    }, [userData]);

    const onFormDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();


        console.log('formData =>', formData);
        await fetchData("auth/Signup", formData, 'POST');

    };

    useEffect(() => {
        if (data) {
            dispatch({
                type: "SET_USER_DATA",
                payload: data ?? { ...initialFormData }
            })
            navigate('/')
        }
    }, [data]);

    const { username, fullname, email, password, confirmPassword } = formData;
    return (
        <div style={styles.container}>
            <form style={styles.form} onSubmit={handleSignup}>
                <h2 style={styles.title}>Create Account</h2>

                <input
                    type="text"
                    placeholder="username"
                    style={styles.input}
                    value={username}
                    name="username"
                    onChange={onFormDataChange}
                />

                <input
                    type="text"
                    placeholder="fullname"
                    style={styles.input}
                    value={fullname}
                    name="fullname"
                    onChange={onFormDataChange}
                />

                <input
                    type="email"
                    placeholder="Email"
                    style={styles.input}
                    value={email}
                    name="email"
                    onChange={onFormDataChange}
                />

                <input
                    type="password"
                    placeholder="Password"
                    style={styles.input}
                    value={password}
                    name="password"
                    onChange={onFormDataChange}
                />

                <input
                    type="password"
                    placeholder="Confirm Password"
                    style={styles.input}
                    value={confirmPassword}
                    name="confirmPassword"
                    onChange={onFormDataChange}
                />

                <p>
                    {error && <span style={{ color: "red" }}>{error}</span>}
                </p>
                <button style={styles.button} type="submit">
                    Sign Up
                </button>
                <p style={styles.bottomText}>
                    Already have an account? <Link to="/login" style={styles.loginLink}>Login</Link>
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
        backgroundColor: "#10b981",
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

export default Signup;
