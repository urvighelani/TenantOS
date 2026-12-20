import { createContext, useContext, useState } from "react";

const TenantContext = createContext();

export function TenantProvider({ children }) {
  const [tenant, setTenant] = useState({
    name: "Sharma Properties",
    color: "#4f46e5",
    logo: "🏢"
  });

  const changeTenant = (name, color) => {
    setTenant({ ...tenant, name: name, color: color });
  };

  return (
    <TenantContext.Provider value={{ tenant, changeTenant }}>
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  return useContext(TenantContext);
}