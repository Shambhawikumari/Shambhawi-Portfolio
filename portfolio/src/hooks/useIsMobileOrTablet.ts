import { useEffect, useState } from "react";

export type DeviceType = "mobile" | "tablet" | "desktop";

export const useIsMobileOrTablet = () => {
  const [device, setDevice] = useState<DeviceType>("desktop");

  useEffect(() => {
    const updateDevice = () => {
      const width = window.innerWidth;

      if (width <= 768) {
        setDevice("mobile");
      } else if (width <= 1024) {
        setDevice("tablet");
      } else {
        setDevice("desktop");
      }
    };

    updateDevice();
    window.addEventListener("resize", updateDevice);

    return () => window.removeEventListener("resize", updateDevice);
  }, []);

  return {
    isMobile: device === "mobile",
    isTablet: device === "tablet",
    isDesktop: device === "desktop",
    device,
  };
};
