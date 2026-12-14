export default function Sidebar() {
    return (
        <aside className="fixed min-h-screen shadow-s min-w-48 top-16 bottom-0 left-0 bg-white text-white p-2">
            <div>
                <ul className="flex flex-col gap-2">
                    <li className="cursor-pointer flex items-center">
                        <a
                            href="/dashboard"
                            className="w-full bg-indigo-100 text-black px-4 py-1 rounded-xl"
                        >
                            Dashboard
                        </a>
                    </li>
                    <li className="cursor-pointer flex items-center">
                        <a
                            href="/login"
                            className="w-full bg-indigo-100 text-black px-4 py-1 rounded-xl"
                        >
                            Masuk
                        </a>
                    </li>
                </ul>
            </div>
        </aside>
    );
}
