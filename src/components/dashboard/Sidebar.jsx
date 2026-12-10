"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { openModal } from "@/redux/slices/authSlice";
import { logoutUser } from "@/services/auth";
import { AiOutlineLogout } from "react-icons/ai";

import {
  AiOutlineHome,
  AiOutlineSearch,
  AiOutlineSetting,
  AiOutlineQuestionCircle,
  AiOutlineLogin,
} from "react-icons/ai";

import { BsBookmark, BsPencil } from "react-icons/bs";

const mainLinks = [
  {
    name: "For you",
    href: "/for-you",
    icon: AiOutlineHome,
  },
  {
    name: "My Library",
    href: "/library",
    icon: BsBookmark,
    disabled: true,
  },
  {
    name: "Highlights",
    icon: BsPencil,
    disabled: true,
  },
  {
    name: "Search",
    icon: AiOutlineSearch,
    disabled: true,
  },
];

const bottomLinks = [
  {
    name: "Settings",
    href: "/settings",
    icon: AiOutlineSetting,
  },
  {
    name: "Help & Support",
    icon: AiOutlineQuestionCircle,
    disabled: true,
  }
];

function SidebarLink({ item, pathname, closeSidebar }) {
  const Icon = item.icon;
  const isActive = pathname === item.href;

  const className = `sidebar__link--wrapper ${
    isActive ? "sidebar__link--active" : ""
  } ${item.disabled ? "sidebar__link--disabled" : ""}`;

  const content = (
    <>
      <div className="sidebar__link--icon">
        <Icon />
      </div>

      <div className="sidebar__link--text">
        {item.name}
      </div>
    </>
  );

  if (item.disabled) {
    return (
      <div className={className} aria-disabled="true">
        {content}
      </div>
    );
  }

  if (!item.href) {
    return (
      <button type="button" className={className}>
        {content}
      </button>
    );
  }

  return (
    <Link
      href={item.href}
      className={className}
      onClick={closeSidebar}
      aria-current={isActive ? "page" : undefined}
    >
      {content}
    </Link>
  );
}

export default function Sidebar({ sidebarOpen, closeSidebar }) {
  const pathname = usePathname();
  const dispatch = useDispatch();

const { user, loading } = useSelector(
  (state) => state.auth
);

async function handleAuthClick() {
  if (loading) return;

  try {
    if (user) {
      await logoutUser();
    } else {
      dispatch(openModal("login"));
    }

    closeSidebar();
  } catch (error) {
    console.error("Authentication failed:", error);
  }
}

  return (
    <aside
      id="dashboard-sidebar"
      className={`sidebar ${sidebarOpen ? "sidebar--open" : ""}`}
    >
      <div className="sidebar__logo">
        <Link href="/" onClick={closeSidebar}>
          <img
            src="/assets/logo.png"
            alt="Summarist"
          />
        </Link>
      </div>

      <div className="sidebar__wrapper">
        <div className="sidebar__top">
          {mainLinks.map((item) => (
            <SidebarLink
              key={item.name}
              item={item}
              pathname={pathname}
              closeSidebar={closeSidebar}
            />
          ))}
        </div>

        <div className="sidebar__bottom">
          {bottomLinks.map((item) => (
            <SidebarLink
            key={item.name}
            item={item}
            pathname={pathname}
            closeSidebar={closeSidebar}
          />
          ))}
          <button
            type="button"
            className="sidebar__link--wrapper"
            onClick={handleAuthClick}
            disabled={loading}
          >
            <div className="sidebar__icon--wrapper">
              {user ? <AiOutlineLogout /> : <AiOutlineLogin />}
            </div>

            <div className="sidebar__link--text">
              {user ? "Logout" : "Login"}
            </div>
          </button>
        </div>
      </div>
    </aside>
  );
}