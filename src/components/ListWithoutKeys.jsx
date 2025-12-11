function ListWithoutKeys() {
  const items = ["A", "B", "C"];

  return (
    <>
      {items.map((item) => (
        <p>{item}</p> 
      ))}
    </>
  );
}
export default ListWithoutKeys;