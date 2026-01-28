import LoginForm from "../../components/auth/LoginForm";

export default function Login() {
    return (
        <div className="bg-[#1C1C1C] min-h-screen flex">
            <div className="min-h-screen w-1/2 relative overflow-hidden">
                <img
                    src="/splitBack.png"
                    alt="Background"
                    className="h-screen w-screen object-cover"
                />
                <h1 className="absolute inset-0 flex mt-50 justify-center text-white text-9xl font-extrabold tracking-tight">
                    Login
                </h1>
            </div>

            <div className="min-h-screen w-1/2">
                <LoginForm />
            </div>
        </div>
    );
}