import React from "react";

const DynamicNumberList = () => {

    const numberArray = [12, 78, 45, 89, 23, 67, 90, 34, 55, 10];

    return (
        <div>
            <h3>Numbers Greater Than 50</h3>

            <ul>
                {numberArray
                    .filter((num) => num > 50)   
                    .map((num, index) => (     
                        <li key={index}>{num}</li>
                    ))}
            </ul>
        </div>
    );
};

export default DynamicNumberList;
