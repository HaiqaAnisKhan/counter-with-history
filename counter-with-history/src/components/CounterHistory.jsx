import { useState, useEffect } from "react";
import "./CounterHistory.css";
export function CounterHistoy(){
    const [count,setCount]=useState(0); {/* a state to save the count*/}
    const [history,setHistory]=useState(JSON.parse(localStorage.getItem("history")) || []); {/* a state to save the past counts in the array called history*/}
    useEffect(() => {
        localStorage.setItem("history", JSON.stringify(history));
    }, [history]);
    function countFunc(){ {/* Function that will increment count by 1 each time the button is pressed*/}
        setCount(count+1);
        setHistory([...history, count]);
    }
    function decrementFunc(){ {/* Function that will decrement count by 1 each time the button is pressed*/}
        setCount(count-1);
        setHistory([...history, count]); {/* This includes the past count (adds it to the array of history)*/}
    }
    function resetFunc(){ {/* Function that will reset the count to 0*/}
        setCount(0);
        setHistory([...history, 0]);
    }
    function clearHistory() {
        setHistory([]);
        localStorage.removeItem("history");
    }
    return(
        <div className="container">
        <h1 className="title">Counter App</h1>
        <p className="count">The Count is {count}</p>
        <div className="buttons">
            <button className="increment" onClick={countFunc}>Increment</button>
            <button className="decrement" onClick={decrementFunc}>Decrement</button>
            <button className="reset" onClick={resetFunc}>Reset</button>
        </div>
        <h3>List of past counts:</h3>
        <div className="history"> {/* .Map used to display the history array index by index*/}
            {history.map((value,index) =>( 
                <p key={index} className="history-item">{value}</p>
            ))}
        </div>
        <button className="clear" onClick={clearHistory}>Clear History</button>
        </div>
    );
}
