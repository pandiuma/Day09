const FruitList = () => {
    const fruits = ["Apple", "Orange", "Banana"];
    return (
        <ul>
            {fruits.map((fruit, index) => (
                <li key={index}>{fruit}</li>
            ))}
        </ul>
    );
};

export default FruitList;