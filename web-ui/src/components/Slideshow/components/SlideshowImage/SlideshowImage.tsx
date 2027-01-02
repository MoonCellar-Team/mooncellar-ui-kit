import { FC, useEffect, useRef, useState } from "react";
import styles from "./SlideshowImage.module.scss";
import { WebUIImage as Image } from "../../../../primitives";
import classNames from "classnames";
import { Skeleton } from "../../../Skeleton";

const MAX_RETRIES = 2;
const RETRY_BASE_DELAY_MS = 2000;

export const SlideshowImage: FC<{ picture: string }> = ({ picture }) => {
  const [isLoading, setIsLoading] = useState(!!picture);
  const [retryCount, setRetryCount] = useState(0);
  const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (retryTimerRef.current !== null) {
        clearTimeout(retryTimerRef.current);
        retryTimerRef.current = null;
      }
    };
  }, []);

  const handleError = () => {
    if (retryCount >= MAX_RETRIES || retryTimerRef.current !== null) return;

    const delay = RETRY_BASE_DELAY_MS * (retryCount + 1);
    retryTimerRef.current = setTimeout(() => {
      retryTimerRef.current = null;
      setRetryCount((prev) => prev + 1);
    }, delay);
  };

  return (
    <>
      {isLoading && <Skeleton radius="inherit" className={styles.skeleton} />}
      <Image
        key={retryCount}
        onLoad={() => setIsLoading(false)}
        onError={handleError}
        className={classNames(styles.image, {
          [styles.image_active]: !isLoading,
        })}
        draggable={false}
        alt="screenshot"
        width={1920}
        height={1080}
        src={picture}
      />
    </>
  );
};
