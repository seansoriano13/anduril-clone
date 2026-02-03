import { Outlet } from 'react-router'
import Nav from '../components/Navbar'
import Footer from '../components/Footer'

function _layout() {
    return (
        <>
            <Nav />
            <div className='bg-black'>
                <Outlet />
            </div>
            <Footer />
        </>
    )
}

export default _layout
