import React from "react";
import { useNavigate } from "react-router-dom";
import Container from "../Container/Container";

function Header() {
  const navigate = useNavigate();
  const navItems = [
    { name: "Home", slug: "/", active: true },
    { name: "Add Post", slug: "/add-post", active: true },
  ];

  return (
    <header className="bg-gray-900 text-white shadow-lg">
      <Container>
        <nav className="flex items-center justify-between py-4">
          {/* Logo placeholder */}
          <div className="text-2xl font-bold tracking-wide">
            Blog<span className="text-blue-500">App</span>
          </div>

          {/* Navigation */}
          <ul className="flex gap-3 sm:gap-6">
            {navItems.map(
              (item) =>
                item.active && (
                  <li key={item.name}>
                    <button
                      onClick={() => navigate(item.slug)}
                      className="px-5 py-2 rounded-full bg-gray-800 
                                 hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-600 
                                 hover:shadow-lg transition-all duration-300"
                    >
                      {item.name}
                    </button>
                  </li>
                )
            )}
          </ul>
        </nav>
      </Container>
    </header>
  );
}

export default Header;
