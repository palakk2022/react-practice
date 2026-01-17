const products=[
    {id:1, name:'Laptop', price:1000, isMobile:false},  
    {id:2, name:'Smartphone', price:500,isMobile:true},
    {id:3, name:'Tablet', price:300, isMobile:true},
    {id:4, name:'Desktop', price:1500, isMobile:false}    
]
export default function RenderingLists() {
    const listItems=products.map((product)=>
        <li key={product.id}
         style={{
        color: product.isMobile ? 'yellow' : 'red',
      }}>

            {product.name} - ${product.price} {product.isMobile ? "(Mobile)" : "(Not Mobile)"}
        </li>
    );
    return(
        <div>   
            <h1>Product List</h1>
            <ul>
                {listItems}
            </ul>
        </div>
    )
}
