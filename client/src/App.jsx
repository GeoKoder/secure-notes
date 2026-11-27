import { useState } from "react"
import NotesDashboard from "./components/NotesDashboard"
import RegisterForm from "./components/RegisterForm"
import LoginForm from "./components/LoginForm"
import { AuthProvider, useAuth } from "./context/AuthContext"

function AppContent() {
    const { user, loading }  = useAuth()
    const [showRegister, setShowRegister] = useState(false)

    if (loading) return <div className="loading" role="status"><span className="spinner" />Loading your private notes…</div>

    if (user) return <NotesDashboard />

    return (
        <div className="auth-container">
            <h1 className="app-title">Secure Notes</h1>
            <p className="app-subtitle">Your private, secure note-taking app</p>
            {showRegister ? (
                <RegisterForm onSwitchToLogin={() => setShowRegister(false)} />
            ) : (
                <LoginForm onSwitchToRegister={() => setShowRegister(true)} />
            )}
        </div>
    )
}

export default function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    )
}
