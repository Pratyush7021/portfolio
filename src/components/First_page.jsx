import React from 'react'

function First_page() {
    return (

    <section className='bg-gray-900 text-white h-screen flex flex-col justify-center items-center text-center px-4'>

        <h1 className='text-4xl font-semibold absolute top-68 left-17'> 
            Hello, It's Me <br/>
        </h1>

        <h1 className='text-6xl font-semibold absolute top-80 left-17'> 
            Pratyush Kumar Nanda <br/>
        </h1>

        <h1 className='text-4xl font-semibold absolute top-99 left-17'> 
            And i'm a <span className='text-5xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-cyan-400 to-cyan-500 '>
                Frontend Developer
            </span>
        </h1>

        <p className='text-2xl absolute top-120 left-17'> A passionate Full Stack Software Developer 🚀 having an <br/> </p>

        <p className='text-2xl absolute top-127 left-17'> experience of building Web and Mobile applications with <br/> </p>

        <p className='text-2xl absolute top-134 left-17'>   JavaScript / Reactjs / Nodejs / React Native / Devops <br/> </p>

        <p className='text-2xl absolute top-141 left-17'> and some other cool libraries and frameworks.  <br/> </p>

        <img src="photo.png" alt="Description" className='w-130 h-150 rounded-lg absolute top-20 left-210'/> 

        <button className='bg-cyan-500 hover:bg-cyan-300 px-5 py-2 rounded-full font-semibold transition absolute top-155 left-16'>DOWNLOAD MY RESUME</button>

    </section>

    )
}

export default First_page