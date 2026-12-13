import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import LoginForm from '../components/loginForm'
import '../index.css'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <>
            <main className='min-h-screen flex justify-center items-center'>
                <LoginForm/>
            </main>
        </>
    </StrictMode>,
)