import { StrictMode, useEffect, useState } from "react";
import { createRoot } from 'react-dom/client';

type Course = {
    id: number;
    title: string;
    description?: string;
}

const Dashboard = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [error, setError] = useState("")

    useEffect(() => {
        const controller = new AbortController()
        
        const getCourses = async() => {
            try {
                const response = await fetch(
                    "http://localhost:3000/api/cource",
                    {
                        method: "GET",
                        credentials: 'include',
                        headers: {
                            "Content-Type": "application/json"
                        },
                    }
                )

                const result = await response.json();

                if(!response.ok || result.status === 'error') {
                    console.log(error);
                    window.location.href = '/'
                }

                setCourses(result.data);
                console.log(result)
            } catch(err) {
                setError(err instanceof Error ? err.message : 'Terjadi kesalahan')
            }
        }

        getCourses();

        return () => {
            controller.abort()
        }
    }, [])


    return (
        <div>
            <h2>Daftar COURSE</h2>
            {courses.length === 0 ? (<p>Belum ada course</p>) : (courses.map((course) => (
                <div key={course.id}>
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                </div>
            ))) }
        </div>
    )
}

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <>
            <Dashboard />
        </>
    </StrictMode>
)