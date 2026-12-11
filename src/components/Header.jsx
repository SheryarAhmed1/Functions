import React from 'react'
import { Link } from 'react-router-dom';
import LoginBtn from './LoginBtn';

const Header = () => {
    return (
        <header className="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/85 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <Link
                    to="/"
                    className="text-lg font-semibold tracking-tight text-neutral-900"
                >
                    Brand
                </Link>

                <nav aria-label="Primary">
                    <ul className="flex items-center gap-2 sm:gap-6 text-sm font-medium text-neutral-600">
                        <li>
                            <Link
                                to="/"
                                className="rounded-full px-3.5 py-1.5 transition hover:bg-neutral-100 hover:text-neutral-900"
                            >
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/portfolio"
                                className="rounded-full px-3.5 py-1.5 transition hover:bg-neutral-100 hover:text-neutral-900"
                            >
                                Portfolio
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/Projects"
                                className="rounded-full bg-neutral-900 px-4 py-1.5 text-white transition hover:bg-neutral-800"
                            >
                                Projects
                            </Link>
                        </li>
                        <LoginBtn />
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Header
