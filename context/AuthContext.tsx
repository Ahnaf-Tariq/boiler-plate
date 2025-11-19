"use client";
import { createContext, useState, PropsWithChildren } from "react";
import toast from "react-hot-toast";
import { removeCookie } from "@/lib/cookies";
import { Routes } from "@/routes/Routes";
import { useRouter } from "next/navigation";

interface AuthContextType {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (value: boolean) => void;
  logoutModal: boolean;
  setLogoutModal: (value: boolean) => void;
  activeModal: boolean;
  setActiveModal: (value: boolean) => void;
  handleLogoutClick: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [logoutModal, setLogoutModal] = useState(false);
  const [activeModal, setActiveModal] = useState(false);

  const handleLogoutClick = () => {
    toast.success("log out successfully!");
    removeCookie("token");
    removeCookie("refreshToken");
    router.push(Routes.LOGIN);
    setLogoutModal(false);
    setIsSidebarOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isSidebarOpen,
        setIsSidebarOpen,
        logoutModal,
        setLogoutModal,
        activeModal,
        setActiveModal,
        handleLogoutClick,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
