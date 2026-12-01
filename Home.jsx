
import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();

    function login() {
        navigate("/signin");
    }

    return (
        <div
            className="hf bgi"
            style={{
                backgroundImage: "url('https://i.pinimg.com/736x/87/c0/89/87c089b27bfb29b3082800970a6c0e1c.jpg')"
            }}
        >
            <nav className="fxc p1">
                <button
                    onClick={login}
                    className="bg20 b1 fsm px2 sh2"
                    style={{ color: "silver" }}
                >
                    Login
                </button>
            </nav>
        </div>
    );
}
