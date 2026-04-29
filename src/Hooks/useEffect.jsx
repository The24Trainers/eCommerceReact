import React, { useEffect } from 'react'

 function UseEffect() {

  useEffect( () => {
        

   async function FetchMyData(){
       let products = await fetch('https://jsonplaceholder.typicode.com/posts')
    //    console.log(products)
    
    let result =  await products.json()
       console.log(result)

   }

    FetchMyData()     



    },[] )


  return (
    <div>

            

    </div>
  )
}

export default UseEffect



