const upFL = (string: string) => {
  return !!string?.length
    ? string.slice(0, 1).toUpperCase() + string.slice(1).toLowerCase()
    : "";
};

export const moveItem = <T>(items: T[], from: number, to: number) => {
  if (to < 0 || to >= items.length || from === to) return items;

  const next = [...items];
  const [item] = next.splice(from, 1);

  next.splice(to, 0, item);

  return next;
};

const checkWindow = <T>(callback: () => T): T | undefined => {
  if (typeof window !== "undefined") {
    return callback();
  } else {
    return undefined;
  }
};

const addLeadingZero = (num: number) => {
  return num <= 9 ? "0" + num.toString() : num.toString();
};

const getUTCString = (offset: number) => {
  return `UTC${offset <= 0 ? "+" : ""}${-Math.round(offset / 60)}`;
};

const getTimezoneOffset = (timeZone?: string) => {
  if (!timeZone) return null;

  const dateTimezone = new Date(
    new Date().toLocaleString(navigator.language, {
      timeZone,
    })
  );
  const dateUTC = new Date(
    new Date().toLocaleString(navigator.language, {
      timeZone: "UTC",
    })
  );

  return (dateUTC.getTime() - dateTimezone.getTime()) / 1000 / 60;
};

const formatDate = (
  date: string | Date,
  options?: {
    delimiter?: string;
    isWithTime?: boolean;
    isWithUTC?: boolean;
    isISO?: boolean;
    isUTC?: boolean;
    timeZone?: string;
  }
) => {
  const parsedDate = typeof date === "string" ? new Date(date) : date;

  if (options?.isISO && !options.isUTC) {
    return (
      parsedDate.getFullYear() +
      (options?.delimiter || "-") +
      addLeadingZero(parsedDate.getMonth() + 1) +
      (options?.delimiter || "-") +
      addLeadingZero(parsedDate.getDate()) +
      (options?.isWithTime
        ? `T${addLeadingZero(parsedDate.getHours())}:${addLeadingZero(parsedDate.getMinutes())}:${addLeadingZero(parsedDate.getSeconds())}Z`
        : "")
    );
  }

  if (options?.isISO && options?.isUTC) {
    return (
      parsedDate.getUTCFullYear() +
      (options?.delimiter || "-") +
      addLeadingZero(parsedDate.getUTCMonth() + 1) +
      (options?.delimiter || "-") +
      addLeadingZero(parsedDate.getUTCDate()) +
      (options?.isWithTime
        ? `T${addLeadingZero(parsedDate.getUTCHours())}:${addLeadingZero(parsedDate.getUTCMinutes())}:${addLeadingZero(parsedDate.getUTCSeconds())}Z`
        : "")
    );
  }

  return (
    addLeadingZero(parsedDate.getDate()) +
    (options?.delimiter || ".") +
    addLeadingZero(parsedDate.getMonth() + 1) +
    (options?.delimiter || ".") +
    parsedDate.getFullYear() +
    (options?.isWithTime
      ? ` ${addLeadingZero(parsedDate.getHours())}:${addLeadingZero(parsedDate.getMinutes())}`
      : "") +
    (options?.isWithUTC
      ? ` (${getUTCString(getTimezoneOffset(options?.timeZone) || parsedDate.getTimezoneOffset())})`
      : "")
  );
};

export const PAGE_SCROLL_ID = "page-scroll";

export const scrollPageToTop = (behavior: ScrollBehavior = "auto") => {
  const container = checkWindow(() => document.getElementById(PAGE_SCROLL_ID));

  if (container) {
    container.scrollTo({ top: 0, behavior });

    return;
  }

  checkWindow(() => window.scrollTo({ top: 0, behavior }));
};

export const commonUtils = {
  upFL,
  moveItem,
  checkWindow,
  formatDate,
};
