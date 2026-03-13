import { useState } from "react";

export default function Counter() {
	const [counter, setCounter] = useState(0);

	function increment() {
		setCounter(counter + 1);
	}

	return (
		<div>
			<h1>This is a counter component.</h1>
			<p>Click in the button to increase the counter:</p>
			<button onClick={increment}>+1</button>
			<span>{counter}</span>
		</div>
	);
}
