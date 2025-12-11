function FruitList1() {
    const fruits = ["Mango", "Orange", "Pineapple"];

    return (
        <>
            {fruits.map((fruit) => (
                <p key={fruit}>{fruit}</p>
            ))}
        </>
    );
}
export default FruitList1;