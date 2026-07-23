function Colour({ changeColor }) {
  return (
    <div>
      <button onClick={() => changeColor("red")}>Red</button>

      <button onClick={() => changeColor("blue")}>Blue</button>

      <button onClick={() => changeColor("green")}>Green</button>
    </div>
  );
}

export default Colour;