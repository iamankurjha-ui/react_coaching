import Props from './Props'
// const PropsChild =(props)=>{
//     console.log(props)
//     let {myname,myage}=props
//     return(
//         <div>
//             This is child 
//             <h1>My name is {myname} and my age is {myage} </h1>
//         </div>
// //     )
// const PropsChild =({myimg,myprice,mydes})=>{
//     return(
//         <div id='card'>
//             <img src={myimg} alt="" />
//             <h1>Price{myprice}</h1>
//             <h3>{mydes}</h3>
//             <button>Buy now</button>
//         </div>
//     )
// }
// export default PropsChild


import React from 'react'

const PropsChild = ({mydata}) => {
  return (
    <>
    <h1>This is child</h1>
    {mydata.map((e)=>(
        <div key ={e.id}>
        <h1>{e.name}</h1>
        <p>{e.price}</p>
        </div>
    ))}
    </>
  )
}
export default PropsChild