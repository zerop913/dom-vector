export const BREAKPOINTS = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;

export const useBreakpoint = () => {
  if (typeof window === "undefined") return "lg";

  const width = window.innerWidth;

  if (width >= BREAKPOINTS["2xl"]) return "2xl";
  if (width >= BREAKPOINTS.xl) return "xl";
  if (width >= BREAKPOINTS.lg) return "lg";
  if (width >= BREAKPOINTS.md) return "md";
  if (width >= BREAKPOINTS.sm) return "sm";
  return "xs";
};

export const getDeviceType = () => {
  if (typeof window === "undefined") return "desktop";

  const width = window.innerWidth;
  const userAgent = navigator.userAgent;

  const isMobileDevice =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      userAgent
    );
  const isTouchDevice =
    "ontouchstart" in window || navigator.maxTouchPoints > 0;

  if (width < BREAKPOINTS.md && (isMobileDevice || isTouchDevice)) {
    return "mobile";
  } else if (width < BREAKPOINTS.lg) {
    return "tablet";
  } else {
    return "desktop";
  }
};

export const supportsHover = () => {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(hover: hover)").matches;
};

export const getSafeAreaInsets = () => {
  if (typeof window === "undefined")
    return { top: 0, bottom: 0, left: 0, right: 0 };

  const style = getComputedStyle(document.documentElement);

  return {
    top: parseInt(style.getPropertyValue("env(safe-area-inset-top)") || "0"),
    bottom: parseInt(
      style.getPropertyValue("env(safe-area-inset-bottom)") || "0"
    ),
    left: parseInt(style.getPropertyValue("env(safe-area-inset-left)") || "0"),
    right: parseInt(
      style.getPropertyValue("env(safe-area-inset-right)") || "0"
    ),
  };
};

export const getResponsiveSize = (sizes: {
  xs?: string | number;
  sm?: string | number;
  md?: string | number;
  lg?: string | number;
  xl?: string | number;
  "2xl"?: string | number;
}) => {
  const currentBreakpoint = useBreakpoint();

  if (currentBreakpoint === "2xl" && sizes["2xl"]) return sizes["2xl"];
  if ((currentBreakpoint === "2xl" || currentBreakpoint === "xl") && sizes.xl)
    return sizes.xl;
  if (["2xl", "xl", "lg"].includes(currentBreakpoint) && sizes.lg)
    return sizes.lg;
  if (["2xl", "xl", "lg", "md"].includes(currentBreakpoint) && sizes.md)
    return sizes.md;
  if (["2xl", "xl", "lg", "md", "sm"].includes(currentBreakpoint) && sizes.sm)
    return sizes.sm;

  return (
    sizes.xs || sizes.sm || sizes.md || sizes.lg || sizes.xl || sizes["2xl"]
  );
};

export const RESPONSIVE_CLASSES = {
  container: "w-full mx-auto px-4 sm:px-6 lg:px-8",
  section: "py-12 sm:py-16 lg:py-20 xl:py-24",
  grid: {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    5: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
    6: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
  },
  text: {
    xs: "text-xs sm:text-sm",
    sm: "text-sm sm:text-base",
    base: "text-sm sm:text-base lg:text-lg",
    lg: "text-base sm:text-lg lg:text-xl",
    xl: "text-lg sm:text-xl lg:text-2xl",
    "2xl": "text-xl sm:text-2xl lg:text-3xl",
    "3xl": "text-2xl sm:text-3xl lg:text-4xl",
    "4xl": "text-3xl sm:text-4xl lg:text-5xl xl:text-6xl",
    "5xl": "text-4xl sm:text-5xl lg:text-6xl xl:text-7xl",
  },
  spacing: {
    xs: "p-2 sm:p-3",
    sm: "p-3 sm:p-4",
    md: "p-4 sm:p-6 lg:p-8",
    lg: "p-6 sm:p-8 lg:p-12",
    xl: "p-8 sm:p-12 lg:p-16",
  },
  gap: {
    xs: "gap-2 sm:gap-3",
    sm: "gap-3 sm:gap-4",
    md: "gap-4 sm:gap-6",
    lg: "gap-6 sm:gap-8",
    xl: "gap-8 sm:gap-12",
  },
} as const;

export const cn = (...classes: (string | undefined | null | false)[]) => {
  return classes.filter(Boolean).join(" ");
};

export const supportsWebP = () => {
  if (typeof window === "undefined") return false;

  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;

  return canvas.toDataURL("image/webp").indexOf("data:image/webp") === 0;
};

export const getOptimizedImageSrc = (src: string, width: number) => {
  return `${src}?w=${width}&q=75`;
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let lastCall = 0;

  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      func(...args);
    }
  };
};
