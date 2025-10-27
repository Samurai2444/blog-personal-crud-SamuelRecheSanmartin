import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const HomePage = () => {
    const navigate = useNavigate();
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const isAuth = localStorage.getItem("token") !== null;

    const handleGoToLogin = () => {
        navigate("/");
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    useEffect(() => {
        let cancelled = false;

        const fetchPosts = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch(`${API_URL}/posts?_sort=createdAt&_order=desc`);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                if (!cancelled) setPosts(Array.isArray(data) ? data : []);
            } catch (err) {
                if (!cancelled) setError(err.message || String(err));
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        fetchPosts();

        return () => {
            cancelled = true;
        };
    }, []);

    const publishedPosts = posts.filter((p) => p.published);
    const isPosted = publishedPosts.length > 0;

    return (
        <div className="text-center">
            <h1 className="text-3xl font-bold mb-8">Bienvenido a la página de inicio</h1>
            <h2 className="text-3xl font-bold my-8">Post publicados</h2>

            {loading ? (
                <p className="text-gray-600">Cargando posts...</p>
            ) : error ? (
                <p className="text-red-600">Error al cargar posts: {error}</p>
            ) : isPosted ? (
                <div className="max-w-2xl mx-auto text-left">
                    {publishedPosts.map((post) => (
                        <article key={post.id} className="mb-6 p-4 border rounded">
                            <h3 className="text-xl font-semibold">{post.title}</h3>
                            <p className="text-sm text-gray-600">Por {post.authorName}</p>
                            <p className="mt-2">{post.excerpt}</p>
                        </article>
                    ))}
                </div>
            ) : (
                <p className="text-red-600 px-4 py-2 rounded">No hay post publicados</p>
            )}
        </div>
    );
};

export default HomePage;