import { createContext, useContext, useState, ReactNode } from "react";

interface AdminContextType {
    isAdmin: boolean;
    adminLogin: (email: string, password: string) => boolean;
    adminLogout: () => void;
}

const AdminContext = createContext<AdminContextType>({
    isAdmin: false,
    adminLogin: () => false,
    adminLogout: () => {},
});

export function AdminProvider({ children }: { children: ReactNode }) {
    const [isAdmin, setIsAdmin] = useState(() => {
        try { return localStorage.getItem("isAdmin") === "true"; } catch { return false; }
    });

    const adminLogin = (email: string, password: string) => {
        if (email === "admin@cinevault.com" && password === "admin123") {
            setIsAdmin(true);
            try { localStorage.setItem("isAdmin", "true"); } catch {}
            return true;
        }
        return false;
    };

    const adminLogout = () => {
        setIsAdmin(false);
        try { localStorage.removeItem("isAdmin"); } catch {}
    };

    return (
        <AdminContext.Provider value={{ isAdmin, adminLogin, adminLogout }}>
            {children}
        </AdminContext.Provider>
    );
}

export const useAdmin = () => useContext(AdminContext);