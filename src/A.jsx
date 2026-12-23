import React, { useContext } from 'react'
import B from './B'
import MessageContext from './context/MessageContext';

const A = () => {
    const message ="Hello from Ajay Indravarma";
  return (
    <>
    <MessageContext.Provider value={message}>
        <B></B>
    </MessageContext.Provider>
    </>
  );
}

export default A