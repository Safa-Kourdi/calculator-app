
export default function resultReduser(resultState, action){
    if (action.type === "added") {
    return (
      Number(action.payload.firstNumber) + Number(action.payload.secondNumber)
    );
  } else if (action.type === "subtracted") {
    
    return (
      Number(action.payload.firstNumber) - Number(action.payload.secondNumber)
    );
  } else if (action.type === "multiplied") {
    return (
      Number(action.payload.firstNumber) * Number(action.payload.secondNumber)
    );
  } else if (action.type === "divided") {
    return (
      Number(action.payload.firstNumber) / Number(action.payload.secondNumber)
    );
  }
}