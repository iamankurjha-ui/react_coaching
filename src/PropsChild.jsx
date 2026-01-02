import Props from './props'
// const PropsChild =(props)=>{
//     console.log(props)
//     let {myname,myage}=props
//     return(
//         <div>
//             This is child 
//             <h1>My name is {myname} and my age is {myage} </h1>
//         </div>
//     )
const PropsChild =({myimg,myprice,mydes})=>{
    return(
        <div id='card'>
            <img src={myimg} alt="" />
            <h1>Price{myprice}</h1>
            <h3>{mydes}</h3>
            <button>Buy now</button>
        </div>
    )
}
export default PropsChild