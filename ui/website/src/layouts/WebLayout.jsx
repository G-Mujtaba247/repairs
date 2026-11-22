import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

const WebLayout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main id="main-content" className="flex-1 pt-16">
                {children}
            </main>
            <Footer />
        </div>
    )
}

export default WebLayout