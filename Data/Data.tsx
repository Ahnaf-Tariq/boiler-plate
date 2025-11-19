import { Routes } from "@/routes/Routes";
import {
  FaUsers,
  FaShieldAlt,
  FaFileContract,
  FaStore,
  FaBoxOpen,
  FaShoppingCart,
} from "react-icons/fa";
import { MdCategory, MdDashboard } from "react-icons/md";
import { BiSolidHelpCircle } from "react-icons/bi";
import { TbBrandDatabricks, TbTargetArrow } from "react-icons/tb";

export const sidebarMenu = [
  {
    label: "Dashboard",
    to: Routes.DASHBOARD,
    icon: <MdDashboard />,
  },
  {
    label: "Users",
    to: Routes.USERS,
    icon: <FaUsers />,
  },
  {
    label: "Catalog",
    icon: <FaShoppingCart />,
    to: "#",
    children: [
      {
        label: "Products",
        to: Routes.PRODUCTS,
        icon: <FaStore />,
      },
      {
        label: "Brands",
        to: Routes.BRAND,
        icon: <TbBrandDatabricks />,
      },
      {
        label: "Category",
        to: Routes.CATEGORY,
        icon: <MdCategory />,
      },
    ],
  },
  {
    label: "Milestone Tier",
    to: Routes.MILESTONE_SLAB,
    icon: <TbTargetArrow />,
  },
  {
    label: "Orders",
    to: Routes.ORDERS,
    icon: <FaBoxOpen />,
  },
  {
    label: "Privacy Policy",
    to: Routes.PRIVACY_POLICY,
    icon: <FaShieldAlt />,
  },
  {
    label: "Terms & Conditions",
    to: Routes.TERMS_AND_CONDITIONS,
    icon: <FaFileContract />,
  },
  {
    label: "FAQs",
    to: Routes.FAQS,
    icon: <BiSolidHelpCircle />,
  },
];
