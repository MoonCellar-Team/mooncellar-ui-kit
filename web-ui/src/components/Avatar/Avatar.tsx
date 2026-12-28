import { WebUIImage as Image } from "../../primitives";
import classNames from "classnames";
import { FC } from "react";
import { SvgProfile } from "../svg";
import { Tooltip } from "../Tooltip";
import styles from "./Avatar.module.scss";

export interface IAvatarUser {
  _id?: string;
  userName?: string;
  avatar?: string;
}

interface AvatarProps {
  user?: IAvatarUser;
  isWithoutTooltip?: boolean;
  isWithoutHover?: boolean;
  priority?: boolean;
  shape?: "circle" | "rounded";
}

export const Avatar: FC<AvatarProps> = ({
  user,
  isWithoutTooltip,
  isWithoutHover,
  priority,
  shape = "circle",
}) => {
  const avatar = (
    <div className={styles.container}>
      {!!user?.avatar ? (
        <Image
          className={classNames(styles.image, {
            [styles.image_static]: isWithoutHover,
            [styles.image_rounded]: shape === "rounded",
          })}
          src={user.avatar}
          width={90}
          height={90}
          alt={user.userName ? `${user.userName}'s avatar` : "User avatar"}
          priority={priority}
        />
      ) : (
        <div data-prevent-progress className={styles.placeholder__container}>
          <SvgProfile className={styles.placeholder} />
        </div>
      )}
    </div>
  );

  if (isWithoutTooltip) return avatar;

  return (
    <Tooltip className={styles.tooltip} content={user?.userName}>
      {avatar}
    </Tooltip>
  );
};
