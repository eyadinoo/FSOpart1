import { useState } from 'react'

const App = () => {
    // save clicks of each button to its own state
    const [good, setGood] = useState(0)
    const [neutral, setNeutral] = useState(0)
    const [bad, setBad] = useState(0)

    const anecdotes = [
        'If it hurts, do it more often.',
        'Adding manpower to a late software project makes it later!',
        'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
        'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
        'Premature optimization is the root of all evil.',
        'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
        'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
        'The only way to go fast, is to go well.'
    ]
    const [votes,setVotes] = useState(Array(anecdotes.length).fill(0))
    const [selected, setSelected] = useState(0)


    return (
        <div>
            <Header htext="give feedback"/>
            <Button onClick={()=>setGood(good+1)} name="good"/>
            <Button onClick={()=>setNeutral(neutral+1)} name="neutral"/>
            <Button onClick={()=>setBad(bad+1)} name="bad"/>
            <Header htext="statistics"/>
            <Statistics good={good} neutral={neutral} bad={bad} />
            <Header htext="Anecdote generator"/>
            <AnecGen anecdotes={anecdotes} votes={votes} setVotes={setVotes} selected={selected} setSelected={setSelected}/>
            <Header htext="Anecdote with most votes"/>
            <AnecMostVotes votes={votes}  anecdotes={anecdotes}/>
        </div>
    )
}

const AnecMostVotes = (props) => {
    let maxIndex = 0
    for(let i = 0; i< props.votes.length; i++){
        if(props.votes[i] > props.votes[maxIndex]) maxIndex = i
    }

    return <Anecdote selected={maxIndex} {...props} />
}

const Anecdote = (props) => <p>{props.anecdotes[props.selected]}<br/>has {props.votes[props.selected]} votes</p>


const AnecGen = (props) => {


    return (
        <>
            <Anecdote anecdotes={props.anecdotes} votes={props.votes} selected={props.selected}/>
            <Button onClick={()=>{
                const copy = [...props.votes]
                copy[props.selected] +=1
                props.setVotes(copy)
            }} name="vote"/>
            <Button onClick={()=>props.setSelected(Math.floor(Math.random()*props.anecdotes.length))} name="next anecdote"/>
        </>
    )
}

const Statistics = (props)=>{
    if (props.good === 0 && props.neutral === 0 && props.bad === 0) return <p>No feedback given</p>
    return(
        <table><tbody>
            <StatisticLine name="good" num={props.good}/>
            <StatisticLine name="neutral" num={props.neutral}/>
            <StatisticLine name="bad" num={props.bad}/>
            <StatisticLine name="all" num={props.good+props.neutral+props.bad}/>
            <StatisticLine name="average" num={(props.good-props.bad)/(props.good+props.neutral+props.bad)}/>
            <StatisticLine name="positive" num={100*props.good/(props.good+props.neutral+props.bad)}/>
        </tbody></table>
    )
}
const StatisticLine = (props)=>{
    return(
        <tr><td>{props.name}</td><td>{props.num}{props.name==="positive" ? "%" : ""}</td></tr>
    )
}
const Button = (props) => {
    return <button onClick={props.onClick}>{props.name}</button>
}
const Header = ({htext}) => <h1>{htext}</h1>

export default App