import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Datainsert = () => {
  const navigate=useNavigate()
  const[rno,setRno]=useState("")
  const[sname,setSname]=useState("")
  const[mark,setMark]=useState("")
  const[rank,setRank]=useState("")
  const [findres,setFindres]=useState([])

  const dis=(event)=>{
    if(event.target.id==="rno")
      setRno(event.target.value)
    if(event.target.id==="sname")
      setSname(event.target.value)
    if(event.target.id==="mark")
      setMark(event.target.value)
    if(event.target.id==="rank")
      setRank(event.target.value)
  }
  const result=()=>{
    const resjson={
           rno:rno,
           sname:sname,
           mark:mark,
           rank:rank
    }
    console.log("My json:",resjson)
   setFindres([resjson,...findres])
   //setFindres.push(resjson)
  }
    
  return (
    <div>
      <h1>Student information - Insert/Save form</h1>
      <br></br>
      <input type="text" id="rno" onChange={(ev)=>dis(ev)} value={rno} placeholder="Enter your Rno"></input>
      <br></br>
      <input type="text" id="sname" onChange={(ev)=>dis(ev)} value={sname} placeholder="Enter Student Name"></input>
      <br></br>
      <input type="text" id="mark" onChange={(ev)=>dis(ev)}  value= {mark} placeholder="Enter Mark"></input>
      <br></br>
      <input type="text" id="rank" onChange={(ev)=>dis(ev)}value={rank} placeholder='Enter Rank'></input><br></br>
      <button onClick={result}>Store to Array</button>
      <button onClick={()=>navigate("/Help")}>Next</button><br></br>
      <hr color='orange' size='3'></hr>
      <h1>Student Result</h1>
      <hr color='orange' size='3'></hr>
      {findres.map((item)=>
      
        <>
        Roll Number: {item.rno}
        <br></br>
        Your Name: {item.sname}
        <br></br>
        Mark: {item.mark}
        <br></br>
        Rank: {item.rank}
        <hr size="3" color='red' width="50%" align="left"></hr>
        </>
      )}
    </div>
  )
}

export default Datainsert
