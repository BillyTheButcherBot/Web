"use client";
import React, { useEffect, useRef, useState,useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSidebar } from "../context/SidebarContext";
import {
  BoxCubeIcon,
  CalenderIcon,
  ChevronDownIcon,
  GridIcon,
  HorizontaLDots,
  ListIcon,
  PageIcon,
  PieChartIcon,
  PlugInIcon,
  TableIcon,
  UserCircleIcon,
} from "../icons/index";
import SidebarWidget from "./SidebarWidget";
import { FaBitcoin, FaTasks, FaShieldAlt, FaServer, FaChartLine } from "react-icons/fa";

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};

const navItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Übersicht",
    path: "/",
  },
  {
    icon: <FaBitcoin />,
    name: "Crypto",
    path: "/crypto",
  },
  {
    icon: <FaTasks />,
    name: "Tasks",
    path: "/tasks",
  },
  {
    icon: <FaServer />,
    name: "System",
    path: "/system",
  },
  {
    icon: <FaShieldAlt />,
    name: "Security",
    path: "/security",
  },
];

const othersItems: NavItem[] = [];

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const pathname = usePathname();

  const renderMenuItems = (
    navItems: NavItem[],
    menuType: "main" | "others"
  ) => (
    <ul className="flex flex-col gap-4">
      {navItems.map((nav, index) => (
        <li key={nav.name}>
          {nav.subItems ? (
            <button
              onClick={() => handleSubmenuToggle(index, menuType)}
              className={`menu-item group  ${
                openSubmenu?.type === menuType && openSubmenu?.index === index
                  ? "menu-item-active"
                  : "menu-item-inactive"
              } cursor-pointer ${
                !isExpanded && !isHovered
                  ? "lg:justify-center"
                  : "lg:justify-start"
              }`}
            >
              <span
                className={`${
                  openSubmenu?.type === menuType &&
                  openSubmenu?.index === index
                    ? "menu-item-icon-active"
                    : "menu-item-icon-inactive"
                }`}
              >
                {nav.icon}
              </span>
              {(isExpanded || isHovered || isMobileOpen) && (
                <span className="menu-item-text">{nav.name}</span>
              )}
              {(isExpanded || isHovered || isMobileOpen) && (
                <span className="ml-auto">
                  <ChevronDownIcon
                    className={`transition-transform duration-200 opacity-70 ${
                      openSubmenu?.type === menuType &&
                      openSubmenu?.index === index
                        ? "rotate-180"
                        : ""
                    }`}
                  />
                </span>
              )}
            </button>
          ) : (
            <Link
              href={nav.path || "#"}
              className={`menu-item group  ${
                pathname === nav.path
                  ? "menu-item-active"
                  : "menu-item-inactive"
              } ${!isExpanded && !isHovered ? "lg:justify-center" : ""}`}
            >
              <span
                className={`${
                  pathname === nav.path
                    ? "menu-item-icon-active"
                    : "menu-item-icon-inactive"
                }`}
              >
                {nav.icon}
              </span>
              {(isExpanded || isHovered || isMobileOpen) && (
                <span className="menu-item-text">{nav.name}</span>
              )}
            </Link>
          )}

          {nav.subItems &&
            ((isExpanded || isHovered || isMobileOpen) &&
              openSubmenu?.type === menuType &&
              openSubmenu?.index === index) && (
              <ul>
                {nav.subItems.map((subItem) => (
                  <li className="pl-4.5" key={subItem.name}>
                    <Link
                      href={subItem.path}
                      className={`group relative flex items-center gap-2 rounded-lg px-3.5 py-2.5 font-medium duration-300 ease-in-out ${
                        pathname === subItem.path
                          ? "text-black dark:text-white"
                          : "text-gray-500 hover:text-black hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white"
                      }`}
                    >
                      {pathname === subItem.path && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r bg-black dark:bg-white"></span>
                      )}
                      {subItem.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
        </li>
      ))}
    </ul>
  );

  const [openSubmenu, setOpenSubmenu] = useState<{
    type: "main" | "others";
    index: number;
  } | null>(null);

  const handleSubmenuToggle = (index: number, menuType: "main" | "others") => {
    if (openSubmenu?.type === menuType && openSubmenu?.index === index) {
      setOpenSubmenu(null);
    } else {
      setOpenSubmenu({ type: menuType, index });
    }
  };

  useEffect(() => {
    const currentPath = window.location.pathname;
    if (currentPath === "/") {
      setOpenSubmenu({ type: "main", index: 0 });
    }
  }, []);

  return (
    <aside
      className={`absolute left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-stroke bg-white transition-transform duration-300 dark:border-stroke-dark dark:bg-gray-dark ${
      isMobileOpen ? "translate-x-0" : "-translate-x-full"
    } lg:translate-x-0`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center justify-between gap-2 px-6 py-5.5">
        <Link href="/">
          <span className="text-2xl font-bold text-brand-500">Billy</span>
        </Link>
      </div>
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Menu"
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {renderMenuItems(navItems, "main")}
            </div>

            <div className="">
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Other"
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {renderMenuItems(othersItems, "others")}
            </div>
          </div>
        </nav>

        <div className="mb-6 px-6">
          {isExpanded || isHovered || isMobileOpen ? (
            <SidebarWidget />
          ) : (
            <div className="flex justify-center">
              <HorizontaLDots />
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default AppSidebar;
