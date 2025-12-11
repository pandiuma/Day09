function EvenNumbersList() {
  const numbers = [1, 2, 3, 4, 5, 6];

  return (
    <>
      {numbers
        .filter((num) => num % 2 === 0)
        .map((num) => (
          <p key={num}>{num}</p>
        ))}
    </>
  );
}
export default EvenNumbersList;