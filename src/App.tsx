import { NavLink } from "react-router";

function App() {
  return (
    <section className="flex flex-col items-center pt-10 h-screen">
      <h1 className="font-bold text-3xl">Problems List:</h1>
      <ul className="underline list-disc">
        <li>
          <NavLink to="/three-ways-sum">Three ways to sum to n</NavLink>
        </li>
        <li>
          <NavLink to="/currency-exchange-form">Currency Exchange Form</NavLink>
        </li>
        <li>
          <NavLink to="/messy-react">Messy React</NavLink>
        </li>
      </ul>
    </section>
  );
}

export default App;
