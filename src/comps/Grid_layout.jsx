import React, { useEffect, useRef, useState } from 'react'

export default function Grid_layout() {
   const [board, setBoard] = useRef([])
  //  const [boardarr, setBoardarr] = useState(board)

  //  useEffect(()=>{
        for (let i = 1; i<=100;i++){
        setBoard([...board,i])
     }
    // },[boardarr])

  //  useEffect(()=>{

  //    setBoardarr(board)
     
  //   },[])

    console.log(board)
    return (
      <div className='border'>
      {board.map((board,i) => {
        <div className='border '></div>
      })}

    </div>
  )
}
