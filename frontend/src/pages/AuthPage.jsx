import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import api from "../lib/axios";
import { getToken, setAuth } from "../lib/auth";

const AuthPage = () => {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    useEffect(() => {
        if (getToken()) {
            navigate("/");
        }
    }, [navigate]);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email.trim() || !formData.password.trim() || (!isLogin && !formData.name.trim())) {
            toast.error("All fields are required");
            return;
        }

        try {
            setLoading(true);
            const endpoint = isLogin ? "/auth/login" : "/auth/register";
            const payload = isLogin
                ? { email: formData.email, password: formData.password }
                : formData;

            const res = await api.post(endpoint, payload);
            setAuth(res.data);
            toast.success(isLogin ? "Login successful" : "Account created");
            navigate("/");
        } catch (error) {
            const message = error.response?.data?.message || "Authentication failed";
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
            <div className="card w-full max-w-md bg-base-100 shadow-xl">
                <div className="card-body">
                    <h2 className="card-title text-2xl">{isLogin ? "Login" : "Create account"}</h2>

                    <form onSubmit={handleSubmit} className="space-y-4 mt-2">
                        {!isLogin && (
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Name"
                                className="input input-bordered w-full"
                            />
                        )}
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email"
                            className="input input-bordered w-full"
                        />
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Password"
                            className="input input-bordered w-full"
                        />
                        <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                            {loading ? "Please wait..." : isLogin ? "Login" : "Sign up"}
                        </button>
                    </form>

                    <button
                        type="button"
                        className="btn btn-ghost mt-2"
                        onClick={() => setIsLogin((prev) => !prev)}
                    >
                        {isLogin ? "Need an account? Sign up" : "Already have an account? Login"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
