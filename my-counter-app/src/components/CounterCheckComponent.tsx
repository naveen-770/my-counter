import useCounter from "../hooks/useCounter";

const CounterCheckComponent = () => {
  const { counter, increment, decrement, reset } = useCounter();

  return (
    <>
      <h1>Current Counter: {counter}</h1>
      <div>
        <div>
          <button onClick={increment}>Increment</button>
        </div>
        <div>
          <button onClick={decrement}>Decrement</button>
        </div>
        <div>
          <button onClick={reset}>Reset</button>
        </div>
      </div>
    </>
  );
};

export default CounterCheckComponent;
