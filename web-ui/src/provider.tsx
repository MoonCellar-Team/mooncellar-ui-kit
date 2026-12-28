"use client";

import {
  AnchorHTMLAttributes,
  ComponentType,
  createContext,
  CSSProperties,
  ImgHTMLAttributes,
  ReactNode,
  Ref,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type IExpandPosition = "left" | "right" | "bottom-left" | "bottom-right";

export type IScrollPosition =
  | { [key: string]: { top: number; left: number } }
  | undefined;

export interface WebUILinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  ref?: Ref<HTMLAnchorElement>;
  prefetch?: boolean | null;
  replace?: boolean;
  scroll?: boolean;
  shallow?: boolean;
  children?: ReactNode;
}

export interface WebUIImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> {
  src: string;
  alt: string;
  ref?: Ref<HTMLImageElement>;
  width?: number | `${number}`;
  height?: number | `${number}`;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  quality?: number | `${number}`;
  unoptimized?: boolean;
  placeholder?: "blur" | "empty" | `data:image/${string}`;
  blurDataURL?: string;
}

export interface WebUIViewportState {
  isMobile?: boolean;
  isSmall?: boolean;
}

export interface WebUIExpandState {
  expanded?: IExpandPosition[];
  setExpanded: (expanded: IExpandPosition[]) => void;
}

export interface WebUIRecentEmojisState {
  recentEmojis?: string[];
  addRecentEmoji: (emoji: string) => void;
}

export interface WebUIScrollPositionState {
  scrollPosition?: IScrollPosition;
  setScrollPosition: (scrollPosition: IScrollPosition) => void;
}

export interface WebUIAdapter {
  Link: ComponentType<WebUILinkProps>;
  Image: ComponentType<WebUIImageProps>;
  usePathname: () => string;
  useSearchParams: () => Pick<URLSearchParams, "get" | "toString">;
  useViewport: () => WebUIViewportState;
  useExpand: () => WebUIExpandState;
  useRecentEmojis: () => WebUIRecentEmojisState;
  useScrollPosition: () => WebUIScrollPositionState;
}

const DefaultLink: ComponentType<WebUILinkProps> = ({
  href,
  prefetch: _prefetch,
  replace: _replace,
  scroll: _scroll,
  shallow: _shallow,
  ...rest
}) => <a href={href} {...rest} />;

const DefaultImage: ComponentType<WebUIImageProps> = ({
  fill,
  priority,
  quality: _quality,
  unoptimized: _unoptimized,
  placeholder: _placeholder,
  blurDataURL: _blurDataURL,
  style,
  alt,
  ...rest
}) => {
  const fillStyle: CSSProperties | undefined = fill
    ? {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        ...style,
      }
    : style;

  return (
    <img
      alt={alt}
      loading={priority ? "eager" : rest.loading}
      style={fillStyle}
      {...rest}
    />
  );
};

const useDefaultPathname = () =>
  typeof window !== "undefined" ? window.location.pathname : "";

const useDefaultSearchParams = () =>
  useMemo(
    () =>
      new URLSearchParams(
        typeof window !== "undefined" ? window.location.search : ""
      ),
    []
  );

const useDefaultViewport = (): WebUIViewportState => {
  const [viewport, setViewport] = useState<WebUIViewportState>({
    isMobile: undefined,
    isSmall: undefined,
  });

  useEffect(() => {
    const update = () => {
      setViewport({
        isMobile: window.innerWidth <= 768,
        isSmall: window.innerWidth <= 576,
      });
    };

    update();
    window.addEventListener("resize", update);

    return () => window.removeEventListener("resize", update);
  }, []);

  return viewport;
};

let fallbackExpanded: IExpandPosition[] | undefined;
const expandListeners = new Set<() => void>();

const useDefaultExpand = (): WebUIExpandState => {
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const listener = () => forceUpdate((n) => n + 1);
    expandListeners.add(listener);
    return () => {
      expandListeners.delete(listener);
    };
  }, []);

  const setExpanded = useCallback((next: IExpandPosition[]) => {
    fallbackExpanded = next;
    expandListeners.forEach((l) => l());
  }, []);

  return { expanded: fallbackExpanded, setExpanded };
};

const RECENT_EMOJIS_KEY = "mc_web_ui_recent_emojis";

const useDefaultRecentEmojis = (): WebUIRecentEmojisState => {
  const [recentEmojis, setRecentEmojis] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(RECENT_EMOJIS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const addRecentEmoji = useCallback((emoji: string) => {
    setRecentEmojis((prev) => {
      const next = [emoji, ...prev.filter((e) => e !== emoji)].slice(0, 24);
      try {
        window.localStorage.setItem(RECENT_EMOJIS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  return { recentEmojis, addRecentEmoji };
};

let fallbackScrollPosition: IScrollPosition;
const scrollListeners = new Set<() => void>();

const useDefaultScrollPosition = (): WebUIScrollPositionState => {
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const listener = () => forceUpdate((n) => n + 1);
    scrollListeners.add(listener);
    return () => {
      scrollListeners.delete(listener);
    };
  }, []);

  const setScrollPosition = useCallback((next: IScrollPosition) => {
    fallbackScrollPosition = next;
    scrollListeners.forEach((l) => l());
  }, []);

  return { scrollPosition: fallbackScrollPosition, setScrollPosition };
};

const defaultAdapter: WebUIAdapter = {
  Link: DefaultLink,
  Image: DefaultImage,
  usePathname: useDefaultPathname,
  useSearchParams: useDefaultSearchParams,
  useViewport: useDefaultViewport,
  useExpand: useDefaultExpand,
  useRecentEmojis: useDefaultRecentEmojis,
  useScrollPosition: useDefaultScrollPosition,
};

const WebUIContext = createContext<WebUIAdapter>(defaultAdapter);

export interface WebUIProviderProps extends Partial<WebUIAdapter> {
  children: ReactNode;
}

export const WebUIProvider = ({
  children,
  Link,
  Image,
  usePathname,
  useSearchParams,
  useViewport,
  useExpand,
  useRecentEmojis,
  useScrollPosition,
}: WebUIProviderProps) => {
  const parent = useContext(WebUIContext);

  const value = useMemo<WebUIAdapter>(
    () => ({
      Link: Link ?? parent.Link,
      Image: Image ?? parent.Image,
      usePathname: usePathname ?? parent.usePathname,
      useSearchParams: useSearchParams ?? parent.useSearchParams,
      useViewport: useViewport ?? parent.useViewport,
      useExpand: useExpand ?? parent.useExpand,
      useRecentEmojis: useRecentEmojis ?? parent.useRecentEmojis,
      useScrollPosition: useScrollPosition ?? parent.useScrollPosition,
    }),
    [
      parent,
      Link,
      Image,
      usePathname,
      useSearchParams,
      useViewport,
      useExpand,
      useRecentEmojis,
      useScrollPosition,
    ]
  );

  return (
    <WebUIContext.Provider value={value}>{children}</WebUIContext.Provider>
  );
};

export const useWebUI = (): WebUIAdapter => useContext(WebUIContext);
