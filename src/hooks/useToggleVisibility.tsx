import * as React from "react";

export const useToggleVisibility = () => {
  const [visibility, setVisibility] = React.useState<boolean>(true);
  const [rightIcon, setRightIcon] = React.useState<string>("eye");

  const handleVisibility = () => {
    if (rightIcon === "eye") {
      setRightIcon("eye-off");
      setVisibility(!visibility);
    } else if (rightIcon === "eye-off") {
      setRightIcon("eye");
      setVisibility(!visibility);
    }
  };

  return {
    visibility,
    rightIcon,
    handleVisibility,
  };
};
