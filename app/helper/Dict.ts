import {  DeliveryData} from 'Store/Redux-Types';


// TO BE FIXED
const reducerWithDictionary = (arrayOne:DeliveryData[], arrayTwo: DeliveryData[]) => {
    const reducedArray: DeliveryData[] = []
    const dictionary: {[key: string]:boolean } = {} 
  
    arrayOne.forEach(object => {
      if(dictionary[object.id]) return
      dictionary[object.id] = true
      reducedArray.push(object)
    })
   
    arrayTwo.forEach(object => {
      if(dictionary[object.id]) return
      dictionary[object.id] = true
      reducedArray.push(object)
    })
  
    return reducedArray
  }

  export default reducerWithDictionary