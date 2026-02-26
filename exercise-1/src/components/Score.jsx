import React from 'react'
function Statistic({courseResults}) {
    const scores = courseResults.map(student => student.score);
    const average = (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2);
    const minimum = Math.min(...scores);
    const maximum = Math.max(...scores);
    return (
        <div className='statistic_box'>
            <p>Average: {average}</p>
            <p>Minimum: {minimum}</p>
            <p>Maximum: {maximum}</p>
        </div>
    );
}

function Score({courseName, courseResults}) {
  return (
    <div className="scores">
        <h1>{courseName}</h1>

        <table>
            <thead>
                <tr>
                    <th>First name</th>
                    <th>Last name</th>
                    <th>Score</th>
                </tr>
            </thead>
            <tbody>
                {courseResults.map((student, index) => (
                    <tr key={index}>
                        <td>{student.firstName}</td>
                        <td>{student.lastName}</td>
                        <td className={student.score < 50 ? "warning" : ""}>{student.score}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        <Statistic courseResults={courseResults}/>
    </div>
  )
}

export default Score