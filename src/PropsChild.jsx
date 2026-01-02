import Props from './props'
const PropsChild =(props)=>{
    console.log(props)
    let {myname,myage}=props
    return(
        <div>
            This is child 
            <h1>My name is {myname} and my age is {myage} </h1>
        </div>
    )

}
export default PropsChild