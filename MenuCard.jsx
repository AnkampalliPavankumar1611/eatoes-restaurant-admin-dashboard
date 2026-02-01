export default function MenuCard({
    item,onToggle
}){
    return(
        <div style={{border:"1px solid #ccc",padding:10 ,marginBottom:8 }}>
            <h4>{item.name}</h4>
            <p>Rs.{item.price}</p>
            <button onClick={()=>onToggle(item._id)}>{item.isAvailable ? "Available":"Unavailable"}</button>
        </div>
    )
}