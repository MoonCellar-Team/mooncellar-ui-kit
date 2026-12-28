import { ComponentProps } from "react";
import { Toast } from "../components/Toast/Toast";

export type IToast = ComponentProps<typeof Toast> & {
  id: number;
  count: number;
  originalTitle?: string;
};
