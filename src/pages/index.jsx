import { ArrowUpRight } from 'lucide-react'

function Home() {
    return (
        <div className=''>
            <section className='h-[96svh] wrapper'>
                <video
                    autoPlay
                    loop
                    className='h-full object-cover'
                    src='https://cdn.sanity.io/files/61nocsj5/production/c49241df7fc010216d92b6fae03f4c05882344be.mp4'
                ></video>
            </section>

            <section>
                <div className='grid grid-cols-3 grid-rows-3 py-6 wrapper gap-5'>
                    <img
                        className='h-full'
                        src='https://cdn.sanity.io/images/61nocsj5/production/ef05ea9db7468f4bee528c991157537e8b8df57e-872x878.png?rect=0,3,872,872&w=872&h=872&fit=min&auto=format'
                        alt=''
                    />
                    <img
                        className='h-full'
                        src='https://cdn.sanity.io/images/61nocsj5/production/d23c6903421f10c7191873592b8e823362fecbe8-882x878.png?rect=2,0,878,878&w=878&h=878&fit=min&auto=format'
                        alt=''
                    />
                    <img
                        className='h-full'
                        src='https://cdn.sanity.io/images/61nocsj5/production/c79ccecf787d455420edb440cbc7bf6a114cc680-882x878.png?rect=2,0,878,878&w=878&h=878&fit=min&auto=format'
                        alt=''
                    />
                    <img
                        className='row-span-2 h-full'
                        src='https://cdn.sanity.io/images/61nocsj5/production/955e14dfee80e6022b1744580b6996cd435c6153-976x1952.jpg?rect=71,6,835,1670&w=976&h=1952&fit=min&auto=format'
                        alt=''
                    />
                    <img
                        className='col-span-2'
                        src='https://cdn.sanity.io/images/61nocsj5/production/35c91ba3a0603c99720933d52bad4c73f9fdca5f-3000x1500.jpg?w=1920&h=960&fit=min&auto=format'
                        alt=''
                    />
                    <img
                        className='h-full'
                        src='https://cdn.sanity.io/images/61nocsj5/production/16113e3a588bd30e5c67bf2ee6d7a0847845fb28-3000x3000.jpg?w=1920&h=1920&fit=min&auto=format'
                        alt=''
                    />
                    <img
                        className='h-full'
                        src='https://cdn.sanity.io/images/61nocsj5/production/a005eecc853d709de52769704c0a6cc1083ac7c4-1131x630.png?rect=251,0,630,630&w=960&h=960&fit=min&auto=format'
                        alt=''
                    />
                </div>
            </section>

            <section className='grid gap-8 bg-shadows text-white wrapper py-12'>
                <div className='grid grid-cols-2'>
                    <h2 className='text-h5'>Arsenal-1</h2>

                    <div className='flex items-center gap-1 text-sm opacity-70'>
                        <a
                            className=''
                            href=''
                        >
                            Rebuild The Arsenal
                        </a>
                        <ArrowUpRight size={16} />
                    </div>
                </div>

                <img
                    src='https://cdn.sanity.io/images/61nocsj5/production/b3a671f3a39291681b26483bb5e31ea22f53fa37-2844x1600.png?fit=min&auto=format'
                    alt=''
                />
                <div className='grid grid-cols-2'>
                    <p className='font-elios leading-4 text-sm'>
                        DESIGNED BY ANDURIL <br /> BUILT IN OHIO
                    </p>
                    <div className='grid gap-4'>
                        <p>Arsenal-1</p>
                        <p>A new standard in defense manufacturing.</p>
                    </div>
                </div>
            </section>

            <section className='wrapper bg-traffic-white py-12 grid gap-12'>
                <div className='grid grid-cols-2 items-center'>
                    <h1 className='text-4xl'>News & Insights</h1>
                    <a
                        className='flex items-center gap-1 self-end'
                        href=''
                    >
                        All Articles <ArrowUpRight size={16} />{' '}
                    </a>
                </div>
                <div className='grid grid-cols-12'>
                    <div className='col-span-5 flex flex-col gap-12'>
                        <div className=''>
                            <p className='text-xs'>1/15/2026</p>
                            <h2 className='text-h5 leading-9'>
                                Anduril Awarded $23.9 Million Contract for U.S.
                                Marine Corps Organic Precision Fires-Light
                                Program
                            </h2>
                        </div>
                        <p className='text-sm w-[61%]'>
                            Anduril Awarded $23.9 Million Contract for U.S.
                            Marine Corps Organic Precision Fires-Light Program
                        </p>
                        <a
                            href=''
                            className='flex items-center gap-1 text-xs'
                        >
                            Read More <ArrowUpRight size={20} />{' '}
                        </a>
                    </div>
                    <div className='col-span-1'></div>
                    <div className='col-span-6'>
                        <img
                            className='object-cover h-full aspect-video w-full'
                            src='https://cdn.sanity.io/images/61nocsj5/production/6d307fef819ac1c6b20235a880196236c1997f88-11648x8736.jpg?w=1600&fit=min&auto=format'
                            alt=''
                        />
                    </div>
                </div>
                <div className='grid gap-3 pb-8 border-0 border-t pt-3'>
                    <p className='text-sm'>12/9/2025</p>
                    <p className='text-2xl'>
                        Anduril UK deepens partnerships with UK industry for
                        British Army’s Project NYX
                    </p>
                    <a
                        href=''
                        className='flex items-center gap-1 text-xs'
                    >
                        Read More <ArrowUpRight size={20} />{' '}
                    </a>
                </div>
            </section>
            <section className='grid grid-cols-2'>
                <div className='wrapper relative pt-18 pb-24 grid gap-8 bg-freshwater-marsh text-white'>
                    <div className='grid grid-cols-2 items-center'>
                        <h2 className='text-3xl'>Rebooting The Arsenal</h2>
                        <a
                            className='self-end flex items-center justify-end gap-1 text-xs text-traffic-white opacity-70'
                            href=''
                        >
                            Read More <ArrowUpRight size={15} />{' '}
                        </a>
                    </div>
                    <div className='border-0 border-t'></div>
                    <div className='relative w-full'>
                        <img
                            src='https://cdn.sanity.io/images/61nocsj5/production/dddfeebfe9d2f943790ffdbbf2bdbcca1efe6a0d-3840x2160.png?rect=0,14,3840,2133&w=2880&h=1600&fit=min&auto=format'
                            alt=''
                        />
                        <p className='absolute text-[4rem] -bottom-13 right-10'>
                            PT — 01/02
                        </p>
                    </div>
                </div>
                <div className='wrapper relative pt-18 pb-24 grid gap-8 bg-storms-mountain'>
                    <div className='grid grid-cols-2 items-center'>
                        <h2 className='text-3xl'>Rebuild The Arsenal</h2>
                        <a
                            className='self-end flex items-center justify-end gap-1 text-xs opacity-60'
                            href=''
                        >
                            Read More <ArrowUpRight size={15} />{' '}
                        </a>
                    </div>
                    <div className='border-0 border-t'></div>
                    <div className='relative w-full'>
                        <img
                            src='https://cdn.sanity.io/images/61nocsj5/production/a3ee20317f076eb30c952e3ac7ab05308f55d6dd-3840x2160.png?rect=0,14,3840,2133&w=2880&h=1600&fit=min&auto=format'
                            alt=''
                        />
                        <p className='absolute text-[4rem] -bottom-13 right-10'>
                            PT — 01/02
                        </p>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
