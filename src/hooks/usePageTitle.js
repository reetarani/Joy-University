import { useEffect } from "react";

const SITE = "Joy University";

// Sets the browser tab title: usePageTitle("Blog") -> "Blog | Joy University"
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : SITE;
  }, [title]);
}