import { useState } from "react";
import Count from "./Count";
import Button from "./Button";

function Counter() {
    const [count, setCount] = useState(0);

    const addOne = () => {
        setCount((prev) => prev + 1);
    };

    const feedback =
        count > 10 ? "It's higher than 10!" : "Keep counting...";

    return (
        <div>
            <Count value={count} />
            <Button onAdd={addOne} />
            <p>{feedback}</p>
        </div>
    );
}

export default Counter;
