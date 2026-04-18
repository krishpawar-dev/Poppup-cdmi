function Dropdown(props) {
    const chunkSize = 4;
    const rows = [];
    for (let i = 0; i < props.data.length; i += chunkSize) {
        rows.push(props.data.slice(i, i + chunkSize));
    }

    return (
        <div className="mega-menu">
            {rows.map((row, i) => (
                <div className="row" key={i}>
                    {row.map((item, j) => (
                        <div className="box" key={j}>
                            <h3>{item.heading}</h3>
                            {item.courses.map((course, k) => (
                                <p className="course" key={k}>✓ {course}</p>
                            ))}
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
}

export default Dropdown