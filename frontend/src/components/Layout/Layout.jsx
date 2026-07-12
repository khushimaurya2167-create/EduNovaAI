import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main style={{ marginTop: "80px" }}>
        {children}
      </main>
      <Footer />
    </>
  );
}

export default Layout;