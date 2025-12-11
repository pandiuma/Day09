import React from "react";
function ListWithFragment() {
    const items = ["Apple", "Banana", "Cherry"];

    return (
        <>
            {items.map((item) => (
                <React.Fragment key={item}>
                    <p>{item}</p>
                </React.Fragment>
            ))}
        </>
    );
}
export default ListWithFragment;