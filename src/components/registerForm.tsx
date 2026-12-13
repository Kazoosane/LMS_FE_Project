import Button from './button'
import { useState } from 'react';

interface RegisterResponse {
    status: string;
    message: string;
    error?: string;
    data?: {
        username: string;
        email: string;
    }
}

interface FormValues {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
}

// membuat type data FormErrors berdasarkan interface FormValues
// Partial membuat semua property menjadi opsional
// Record membuat object yang tipe datanya sudah ditntukan
// keyOf digunakan untuk mengambil nama property
type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormValues): FormErrors {
    const errors: FormErrors = {};

    if (values.username.trim() === "") {
        errors.username = "Nama pengguna wajib diisi";
    } else if (values.username.trim().length < 3) {
        errors.username = "Nama pengguna minimal 3 karakter";
    }

    if (values.email.trim() === "") {
        errors.email = "Email wajib diisi";
    } else if (!EMAIL_REGEX.test(values.email)) {
        errors.email = "Format email tidak valid";
    }

    if (values.password === "") {
        errors.password = "Kata sandi wajib diisi";
    } else if (values.password.length < 8) {
        errors.password = "Kata sandi minimal 8 karakter";
    } else if (!/[A-Za-z]/.test(values.password) || !/[0-9]/.test(values.password)) {
        errors.password = "Kata sandi harus mengandung huruf dan angka";
    }

    if (values.confirmPassword === "") {
        errors.confirmPassword = "Konfirmasi kata sandi wajib diisi";
    } else if (values.confirmPassword !== values.password) {
        errors.confirmPassword = "Konfirmasi kata sandi tidak sama";
    }

    return errors;
}

export default function RegisterForm() {
    const [values, setValues] = useState<FormValues>({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
    const [submitted, setSubmitted] = useState<boolean>(false);
    const [error, setError] = useState<string>("");
    const [success, setSuccess] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);

    const errors = validate(values);

    // Tampilkan error hanya setelah field disentuh atau form disubmit
    function showError(field: keyof FormValues): string | undefined {
        return (touched[field] || submitted) ? errors[field] : undefined;
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setValues((prev) => ({ ...prev, [name]: value }));
        setError("");
    }

    function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
        const { name } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setSubmitted(true);
        setError("");
        setSuccess("");

        // Hentikan request jika masih ada error validasi
        if (Object.keys(errors).length > 0) return;

        setLoading(true);

        interface Payload {
            username: string;
            email: string;
            password: string;
        }

        const payload: Payload = {
            username: values.username.trim(),
            email: values.email.trim(),
            password: values.password,
        };

        try {
            const res = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const result: RegisterResponse = await res.json();

            if (!res.ok) {
                setError(result.error ?? result.message);
                return;
            }

            setSuccess(result.message);
            window.location.href = "./login";
        } catch {
            setError("Tidak dapat terhubung ke server");
        } finally {
            setLoading(false);
        }
    }

    const inputClass = (field: keyof FormValues) =>
        `mt-1 py-2 px-4 bg-gray-200 rounded-xl ${showError(field) ? "border border-red-500" : ""}`;

    return (
        <form onSubmit={handleSubmit} noValidate className='w-125 p-8 shadow-2xl rounded-2xl'>
            <div className='flex justify-end items-center'>
                <a href="/" className='bg-cyan-900 text-cyan-300 px-3 py-0.5 rounded-xl'>Beranda</a>
            </div>
            <div className='font-bold text-2xl text-center mb-4'>
                DAFTAR AKUN
            </div>

            <div>
                <div className='flex flex-col'>
                    <label htmlFor="username">Nama Pengguna</label>
                    <input
                        type="text" name="username" id="username"
                        value={values.username}
                        onChange={handleChange} onBlur={handleBlur}
                        className={inputClass("username")}
                    />
                    {showError("username") && <p className="text-sm text-red-600">{showError("username")}</p>}
                </div>

                <div className='flex flex-col mt-2'>
                    <label htmlFor="email">Email</label>
                    <input
                        type="email" name="email" id="email"
                        value={values.email}
                        onChange={handleChange} onBlur={handleBlur}
                        className={inputClass("email")}
                    />
                    {showError("email") && <p className="text-sm text-red-600">{showError("email")}</p>}
                </div>

                <div className='flex flex-col mt-2'>
                    <label htmlFor="password">Kata Sandi</label>
                    <input
                        type="password" name="password" id="password"
                        value={values.password}
                        onChange={handleChange} onBlur={handleBlur}
                        className={inputClass("password")}
                    />
                    {showError("password") && <p className="text-sm text-red-600">{showError("password")}</p>}
                </div>

                <div className='flex flex-col mt-2'>
                    <label htmlFor="confirm-password">Konfirmasi Kata Sandi</label>
                    <input
                        type="password" name="confirmPassword" id="confirm-password"
                        value={values.confirmPassword}
                        onChange={handleChange} onBlur={handleBlur}
                        className={inputClass("confirmPassword")}
                    />
                    {showError("confirmPassword") && <p className="text-sm text-red-600">{showError("confirmPassword")}</p>}
                </div>

                <div className='mt-4 flex items-center justify-center'>
                    Sudah memiliki akun? <a href="/login" className='text-cyan-800'> masuk ke akun</a>
                </div>

                <div className='mt-4 flex justify-center'>
                    <Button label={loading ? "MEMPROSES..." : "DAFTAR"} disabled={loading} />
                </div>

                {error && <p className="mt-4 text-center text-red-600">{error}</p>}
                {success && <p className="mt-4 text-center text-green-600">{success}</p>}
            </div>
        </form>
    );
}