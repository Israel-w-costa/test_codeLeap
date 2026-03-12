import { BrowserRouter, Routes, Route } from "react-router";
import { useEffect } from "react";
import { useLocation } from "react-router";
import { Signup } from "../../pages/Signup";

export default function MainRouter() {
  function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
      window.scrollTo({ top: 0 });
    }, [pathname]);

    return null;
  }
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
      <ScrollToTop />
    </BrowserRouter>
  );
}
