import RegisterForm from "../../components/auth/RegisterForm";

export default function Register() {
    return (
        <div className="bg-[#1C1C1C] min-h-screen flex">
            <div className="min-h-screen w-1/2 relative overflow-hidden">
                <img
                    src="/splitBack.png"
                    alt="Background"
                    className="h-screen w-screen object-cover"
                />
                <h1 className="absolute inset-0 flex mt-50 justify-center text-white text-9xl font-extrabold tracking-tight">
                    Register
                </h1>
            </div>

            <div className="min-h-screen w-1/2">
                <RegisterForm />
            </div>
        </div>
    );
}