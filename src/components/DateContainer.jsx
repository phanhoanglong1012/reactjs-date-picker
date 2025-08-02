import { useState } from "react";
import DateDisplay from "./date-display";
import "./date-input.css"

const DateContainer = () => {
    const [date, setDate] = useState(Date.now());
    return (
        <div>
            <input type="date" className="date-input" onChange={(e) => setDate(e.target.value)} />
            <DateDisplay date={date} />
        </div>
    );
}

export default DateContainer;