import banner from "../../assets/images/banner/banner.JPG";

export default function Banner() {
    return (
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <img src={banner} alt="Hero Banner" style={{ width: "100%", maxHeight: "150px", objectFit: "cover" }} />
            <h1>Welcome to FullStack JS Mart</h1>
        </div>
    )
}
