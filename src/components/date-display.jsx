import "./date-input.css"

const DateDisplay = (props) => {
    const { date } = props;
    return (
        <div className="date-display">
            My date is: {date}
        </div>
    );
}

export default DateDisplay;