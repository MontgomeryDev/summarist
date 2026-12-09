"use client";

import { useState } from "react";
import {
  AiOutlineSearch,
  AiOutlineMenu,
  AiOutlineClose,
} from "react-icons/ai";

export default function SearchBar({
  toggleSidebar,
  sidebarOpen,
}) {
  const [search, setSearch] = useState("");

  return (
    <header className="search">
      <div className="search__wrapper">

        <button
          type="button"
          className="search__menu--btn"
          onClick={toggleSidebar}
          aria-label={sidebarOpen ? "Close menu" : "Open menu"}
          aria-expanded={sidebarOpen}
          aria-controls="dashboard-sidebar"
        >
          {sidebarOpen ? <AiOutlineClose /> : <AiOutlineMenu />}
        </button>

        <div className="search__content">
          <div className="search__input--wrapper">
            <input
              className="search__input"
              type="text"
              placeholder="Search for books"
              aria-label="Search for books"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="search__icon" aria-hidden="true">
              <AiOutlineSearch />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}