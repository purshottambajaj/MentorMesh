import { useEffect } from "react";

function useDisableBack() {

  useEffect(() => {

    const blockBack = () => {
      window.history.pushState(null, "", window.location.href);
    };

    blockBack();

    window.addEventListener("popstate", blockBack);

    return () => {
      window.removeEventListener("popstate", blockBack);
    };

  }, []);
}

export default useDisableBack;
