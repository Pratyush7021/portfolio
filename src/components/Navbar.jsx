import React from 'react'

const Navbar = () => {
    return (
    <nav className = "flex item-center justify-between p-5 bg-gray-900 text-white">
        <div className='text-3xl font-bold tracking-wider text-white'>
            <p className = "absolute left-16" > Pratyush  </p>
        </div>

        <ul className='flex space-x-9 text - sm font-medium text-2xl absolute left-110'>
            <li className = "hover:text-cyan-600 cursor-pointer transition"> Home </li>
            <li className = "hover:text-cyan-600 cursor-pointer transition"> About </li>
            <li className = "hover:text-cyan-600 cursor-pointer transition"> Services </li>
            <li className = "hover:text-cyan-600 cursor-pointer transition"> Portfolio </li>
            <li className = "hover:text-cyan-600 cursor-pointer transition"> Contact </li>
        </ul>

        <button className='bg-cyan-500 hover:bg-cyan-300 px-5 py-2 rounded-full font-semibold transition'>Login</button>

    </nav>
    )
}

export default Navbar;