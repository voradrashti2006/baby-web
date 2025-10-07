
// import React from "react";
// import { useState } from "react";
import Box from '@mui/material/Box';


const Products = () => {
    // const data = [
    //     { Category: "Baby-boy", name: "blue" },
    //     { Category: "Baby-boy", name: "red" },
    //     { Category: "Baby-boy", name: "purple" },
    //     { Category: "Baby-boy", name: "yellow" },
    //     { Category: "Baby-boy", name: "pink" },
    //     { Category: "Baby-girl", name: "BMW" },
    //     { Category: "Baby-girl", name: "sedan" },
    //     { Category: "Baby-girl", name: "Tata" },
    //     { Category: "Baby-girl", name: "sujuki" },
    //     { Category: "Baby-girl", name: "GMC" },
    //     { Category: "Boy", name: "apple" },
    //     { Category: "Boy", name: "oneplus" },
    //     { Category: "Boy", name: "motorola" },
    //     { Category: "Boy", name: "oppo" },
    //     { Category: "Boy", name: "vivo" },
    //     { Category: "Girl", name: "blue" },
    //     { Category: "Girl", name: "red" },
    //     { Category: "Girl", name: "purple" },
    //     { Category: "Girl", name: "yellow" },
    //     { Category: "Girl", name: "pink" },
    //     { Category: "Tollder-boy", name: "apple" },
    //     { Category: "Tollder-boy", name: "oneplus" },
    //     { Category: "Tollder-boy", name: "motorola" },
    //     { Category: "Tollder-boy", name: "oppo" },
    //     { Category: "Tollder-boy", name: "vivo" },
    //     { Category: "Tollder-girl", name: "BMW" },
    //     { Category: "Tollder-girl", name: "sedan" },
    //     { Category: "Tollder-girl", name: "Tata" },
    //     { Category: "Tollder-girl", name: "sujuki" },
    //     { Category: "Tollder-girl", name: "GMC" },
    // ];

    // const [list, setlist] = useState(data);

    // const myfunction = (Category) => {
    //     if (Category == "All") {
    //         // console.log(data);
    //         setlist(data);
    //     }
    //     else {
    //         const filds = data.filter((item) => item.Category == Category);
    //         setlist(filds)
    //     }
    // };

    return (
        <>
            {/* <h2 className="product-text">Best Selling</h2> */}
            {/* <button onClick={() => myfunction("All")}>All</button>
            <button onClick={() => myfunction("Baby-boy")}>Baby boy</button>
            <button onClick={() => myfunction("Baby-girl")}>Baby girl</button>
            <button onClick={() => myfunction("Boy")}>Boy</button>
            <button onClick={() => myfunction("Girl")}>Girl</button>
            <button onClick={() => myfunction("Tollder-boy")}>Tollder boy</button>
            <button onClick={() => myfunction("Tollder-girl")}>Tollder girl</button> */}





            {/* {list.map((item, index) => ( */}
            <Box className="product">
                <h2 className="product-text">Best Selling</h2>
                <Box className="card">

                </Box>
                
            </Box>

            {/* ))} */}




<Box className="Knitted">
    <Box className="first-Knitted">
        <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/banner-19.jpg" alt="" />
    </Box>
    <Box className="second-Knitted">
        <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/banner-20.jpg" alt="" />
    </Box>
    <Box className="color-Knitted">
        
    </Box>
</Box>





        </>
    );
}
export default Products;