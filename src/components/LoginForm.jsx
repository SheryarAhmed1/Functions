import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({ email, password });
    };

    const navigate = useNavigate();
    function action() {
        navigate('/')
    }

    return (
        <div className="flex min-h-[70vh] items-center justify-center px-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-sm rounded-3xl border border-neutral-200/80 bg-white p-6 shadow-sm"
            >
                <h1 className="text-xl font-semibold text-neutral-900">Log in</h1>
                <p className="mt-1 text-sm text-neutral-500">
                    Enter your details to continue.
                </p>

                <div className="mt-5 space-y-4">
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-xs font-medium text-neutral-700"
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-sm text-neutral-900 outline-none transition focus:border-neutral-900"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block text-xs font-medium text-neutral-700"
                        >
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-sm text-neutral-900 outline-none transition focus:border-neutral-900"
                        />
                    </div>
                </div>

                <button onClick={action}
                    type="submit"
                    className="mt-6 w-full rounded-full bg-neutral-900 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 cursor-pointer"
                >
                    Sign in
                </button>
            </form>
        </div>
    );
};

export default LoginForm;