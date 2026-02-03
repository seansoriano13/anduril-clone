import Logo from '../assets/Logo'

const FOOTER_LINKS = [
    {
        label: 'COMPANY',
        contents: ['Mission', 'Newsroom', 'Leadership', 'Gear Store'],
    },
    {
        label: 'WORK WITH US',
        contents: ['Career', 'The Forge Program', 'SkillBridge', 'Open Roles'],
    },
    {
        label: 'SOCIAL',
        contents: ['X', 'Youtube', 'Instagram', 'Facebook', 'LinkedIn'],
    },
]

function FooterGrid() {
    return FOOTER_LINKS.map((link) => (
        <div
            key={link.label}
            className='flex flex-col gap-6'
        >
            <p className='text-xs text-white opacity-60 '>{link.label}</p>
            <ul className='grid gap-1'>
                {link.contents.map((content) => (
                    <li key={content}>{content}</li>
                ))}
            </ul>
        </div>
    ))
}

function Footer() {
    return (
        <div className='wrapper py-12 bg-black text-white grid gap-24'>
            <div className='grid grid-cols-2'>
                <Logo size={120} />
                <div className='grid grid-cols-3'>{FooterGrid()}</div>
            </div>
            <div className='flex justify-between'>
                <div className='grid gap-2'>
                    <p className='text-sm'>
                        COPYRIGHT © 2026 ANDURIL INDUSTRIES
                    </p>
                    <ul className='text-white text-xs opacity-60'>
                        <li>Privacy Policy</li>
                        <li>Terms Of Use</li>
                        <li>Modern Anti-Slavery Policy</li>
                        <li>Investor Relations</li>
                        <li>UK Carbon Reduction Plan</li>
                    </ul>
                </div>

                <div className='flex flex-col gap-5'>
                    <p className='text-xs text-white opacity-60'>CONTACT</p>
                    <p>contact@anduril.com</p>
                </div>
            </div>
        </div>
    )
}

export default Footer
