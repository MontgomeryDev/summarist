"use client";

import { useState, useEffect, useRef } from "react";

import {
  AiOutlineSearch,
  AiOutlineMenu,
  AiOutlineClose,
} from "react-icons/ai";

import { searchBooks } from "@/services/books";
import useDebounce from "@/hooks/useDebounce";
import SearchResults from "./SearchResults";

export default function SearchBar({
  toggleSidebar,
  sidebarOpen,
}) {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showResults, setShowResults] = useState(false);

  const searchRef = useRef(null);

  const debouncedSearch = useDebounce(search.trim(), 300);

  useEffect(() => {
    let cancelled = false;

    if (!debouncedSearch) {
      setResults([]);
      setLoading(false);
      setError("");
      return;
    }

    async function fetchResults() {
      try {
        setLoading(true);
        setError("");

        const data = await searchBooks(debouncedSearch);

        if (!cancelled) {
          setResults(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (!cancelled) {
          console.error("Search failed:", err);
          setResults([]);
          setError("Unable to search for books.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchResults();

    return () => {
      cancelled = true;
    };
  }, [debouncedSearch]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setShowResults(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  function closeSearch() {
    setShowResults(false);
    setSearch("");
    setResults([]);
  }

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
          {sidebarOpen ? (
            <AiOutlineClose />
          ) : (
            <AiOutlineMenu />
          )}
        </button>

        <div className="search__content">
          <div
            className="search__input--wrapper"
            ref={searchRef}
          >
            <input
              className="search__input"
              type="text"
              placeholder="Search for books"
              aria-label="Search for books"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowResults(true);
              }}
              onFocus={() => setShowResults(true)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setShowResults(false);
                }
              }}
            />

            <div className="search__icon" aria-hidden="true">
              <AiOutlineSearch />
            </div>

            {showResults && search.trim() && (
              <SearchResults
                results={results}
                loading={
                  loading ||
                  search.trim() !== debouncedSearch
                }
                error={error}
                closeSearch={closeSearch}
              />
            )}
          </div>
        </div>
      </div>
    </header>
  );
}