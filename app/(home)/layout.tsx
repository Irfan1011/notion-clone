import { ReactNode } from "react";

import Navbar from "./_components/Navbar";
import Footer from "./_components/Footer";

const HomeLayout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <Navbar />
      <section className="h-full flex flex-col gap-8 place-content-center place-items-center px-10 text-center">
        {children}
      </section>
      <Footer />
    </>
  );
};

export default HomeLayout;
