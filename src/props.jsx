import React from "react";
import PropsChild from './PropsChild'
// const Props = ()=>{
//     return (
//         <div>
//             Props
//             <div style={{display:"flex"}}>
//                 <PropsChild myimg="https://m.media-amazon.com/images/I/61bMZp3mGDL._SX679_.jpg" myprice="29999" mydes="Apple iPhone 13 (128GB) - Blue"/>
//                 <PropsChild myimg="https://m.media-amazon.com/images/I/71g40mlbinL._SX679_.jpg" myprice="19999" mydes="Samsung Galaxy M32 5G (Black)"/>
//                 <PropsChild myimg="https://m.media-amazon.com/images/I/81bc8mA3nKL._SX679_.jpg" myprice="4999" mydes="Redmi 9A Sport (Nature Green, 2GB RAM, 32GB Storage)"/>
//             </div>
//         </div>
//         // <div>
//         //     <h1>this is props</h1>
//         //     <PropsChild  myname="Ankur" myage="25"/>
//         // </div>
//     )
// }
// export default Props

const Props = () => {
let course =[
    {
    id:"1",
    name :"laptop",
    price : "4000"
    },
    {
    id:"2",
    name :"mobile",
    price : "3000"
    }
]
return(
    <PropsChild mydata={course} />
)
}

export default Props