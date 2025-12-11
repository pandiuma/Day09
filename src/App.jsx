import DynamicNumberList from "./components/DynamicNumberList";
import FruitList from "./components/FruitList";
import TaskList from "./components/TaskList";
import UserTable from "./components/UserTable";
import BasicFragmentExample from "./components/BasicFragmentExample";
import ShortHandFragmentExample from "./components/ShortHandFragmentExample";
import FruitList1 from "./components/FruitList1";
import ListWithFragment from "./components/ListWithFragment";
import ListWithoutKeys from "./components/ListWithoutKeys";
import NestedList from "./components/NestedList";
import StyledElements from "./components/StyledElements";
import TableRowsExample from "./components/TableRowsExample";
import UsersWithIds from "./components/UsersWithIds";
import EvenNumbersList from "./components/EvenNumbersList";


function App() {


  return (
    <div style={{ padding: "20px" }}>
      <h2>Mini Pro:4 Dynamic Number List</h2>
      <DynamicNumberList />

      <h2>Mini Pro:1 Fruit List</h2>
      <FruitList />

      <h2>Mini Pro:3 Task List</h2>
      <TaskList />

      <h2>Mini Pro :2 User Table</h2>
      <UserTable />

      <h2>Introduction to React Fragment</h2>
      <p>React.Fragment is a component that lets you return multiple elements without adding extra nodes to the DOM.</p>
      
      <h2>2.Basic Fragment</h2> 
      <BasicFragmentExample />

      <h2>3.Shorthand Fragment Syntax</h2>
      <ShortHandFragmentExample />

      <h2>4. Fragment With List</h2>
      <ListWithFragment />

      <h2>5.Styled Elements</h2>
      <StyledElements />

      <h2>6. Importance of Keys in React </h2>
      <p>Keys help React identify which items have changed, been added, or removed.
        They improve performance and prevent incorrect UI updates during re-rendering.
        Keys must be stable, unique, and consistent across renders.</p>

      <h2>7. Fruits List</h2>
      <FruitList1 />

      <h2>8. List Without Keys</h2>
      <ListWithoutKeys />

      <h2>10. Users With Ids</h2>
      <UsersWithIds />

      <h2>11.Fragment With Table Rows</h2>
      <TableRowsExample />

      <h2>12.Even Numbers</h2>
      <EvenNumbersList />
      
      <h2>13.Nested List</h2>
      <NestedList />

    </div>
  );
}

export default App;