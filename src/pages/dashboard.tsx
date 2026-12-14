import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { NavbarDashboard } from "../layouts/navbar";
import Sidebar from "../layouts/sidebar";
import "../index.css";

type Course = {
    id: number;
    title: string;
    description?: string;
    created_at: string;
};

const Dashboard = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const getCourses = async () => {
            try {
                const response = await fetch(
                    "http://localhost:3000/api/course",
                    {
                        method: "GET",
                        credentials: "include",
                        headers: {
                            "Content-Type": "application/json",
                        },
                    },
                );

                const result = await response.json();

                if (!response.ok || result.status === "error") {
                    console.log(error);
                    window.location.href = "/";
                }

                setCourses(result.data);
                console.log(result);
            } catch (err) {
                setError(
                    err instanceof Error ? err.message : "Terjadi kesalahan",
                );
            }
        };

        getCourses();

        return () => {
            controller.abort();
        };
    }, []);

    return (
        <>
            <NavbarDashboard />

            <Sidebar />
            <div className="mt-16 ml-48 flex">
                <div className="py-4 px-8">
                    <h2 className="text-2xl">DAFTAR KURSUS</h2>
                    {courses.length === 0 ? (
                        <p>Belum ada course</p>
                    ) : (
                        courses.map((course) => (
                            <div key={course.id} className="shadow-2xl p-4 rounded-xl min-h-48 bg-white">
                                <span>{course.created_at}</span>
                                <h3>{course.title}</h3>
                                <p>{course.description}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </>
    );
};

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <>
            <Dashboard />
        </>
    </StrictMode>,
);
