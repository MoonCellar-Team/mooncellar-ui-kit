"use client";

import { useWebUI, WebUIImageProps, WebUILinkProps } from "./provider";

export const WebUILink = (props: WebUILinkProps) => {
  const { Link } = useWebUI();
  return <Link {...props} />;
};

export const WebUIImage = (props: WebUIImageProps) => {
  const { Image } = useWebUI();
  return <Image {...props} />;
};
