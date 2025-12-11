import React from "react";

function NestedList() {
  const categories = [
    { 
      id: 1,
      title: "Fruits",
      items: ["Apple", "Banana", "Mango"]
    },
    { 
      id: 2,
      title: "Animals",
      items: ["Dog", "Cat", "Elephant"]
    }
  ];
 return (
    <>
      {categories.map((cat) => (
        <React.Fragment key={cat.id}>
          <h3>{cat.title}</h3>
          <ul>
            {cat.items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </React.Fragment>
      ))}
    </>
  );
}

export default NestedList;