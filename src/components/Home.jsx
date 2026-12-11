import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Home = () => {
  const [cart, setCart] = useState({
    drink: 'Pakola',
    water: 'Aqua',
    total: 250,
  });

  function updateCart() {
    setCart(prev => ({
      ...prev,
      total: 270,
    }));
  }

  return (
    <main className="mx-auto max-w-6xl px-6">
      {/* Hero */}
      <section className="py-24 sm:py-32">
        <p className="text-sm font-medium text-neutral-500">
          Frontend Developer &amp; UI Designer
        </p>
        <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-neutral-900 sm:text-6xl">
          Building clean, fast, and thoughtful web interfaces.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600">
          I design and build responsive React applications with a focus on
          clarity, usability, and detail.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800"
          >
            View Portfolio
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="rounded-full border border-neutral-200 px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-900"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Highlights */}
      <section className="grid grid-cols-1 gap-6 border-t border-neutral-200/80 py-14 sm:grid-cols-3">
        <div>
          <h2 className="text-sm font-semibold text-neutral-900">UI Engineering</h2>
          <p className="mt-1.5 text-sm text-neutral-500">
            Component-driven layouts in React and Tailwind CSS.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-neutral-900">Responsive Design</h2>
          <p className="mt-1.5 text-sm text-neutral-500">
            Consistent spacing and behavior across mobile and desktop.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-neutral-900">Performance</h2>
          <p className="mt-1.5 text-sm text-neutral-500">
            Clean state, lean assets, and smooth interactions.
          </p>
        </div>
      </section>
      {/* Counter */}
     
    </main>
  );
};

export default Home;