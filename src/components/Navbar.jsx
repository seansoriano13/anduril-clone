import { Plus } from 'lucide-react'
import Logo from '../assets/Logo'
import { Minus } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

function Nav() {
    const navBarRef = useRef()

    useGSAP(
        () => {
            const showNav = gsap
                .from(navBarRef.current, {
                    yPercent: -100,
                    paused: true,
                    duration: 0.2,
                })
                .progress(1)

            ScrollTrigger.create({
                start: 'top top',
                end: 9999,

                onUpdate: (self) => {
                    if (self.direction === -1) {
                        showNav.play()
                    } else {
                        showNav.reverse()
                    }
                },
            })
        },
        { scope: navBarRef },
    )
    return (
        <nav
            ref={navBarRef}
            className='fixed wrapper py-6 flex justify-between bg-black text-white'
        >
            <Logo size={120} />

            <ul className='flex-center gap-11 text-md'>
                <li>Sea</li>
                <li>Land</li>
                <li>Air</li>
                <li>Space</li>
                <li>Lattice</li>
                <li>Arsenal-1</li>
            </ul>

            <div className='flex-center text-md gap-11'>
                <a href=''>Search</a>
                <div className='flex-center gap-1'>
                    <a href=''>Company</a>
                    <Minus
                        size={20}
                        className='hidden'
                    />

                    <Plus
                        size={20}
                        className=''
                    />
                </div>
            </div>
        </nav>
    )
}

export default Nav
