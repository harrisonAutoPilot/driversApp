import * as Keychain from 'react-native-keychain';
import Config from "react-native-config";
import { AxiosResponse, AxiosError } from 'axios';

import { RejectValue } from "./Types"


type RejectedWithValue = {
   rejectWithValue(rejectValue: RejectValue): {payload: RejectValue}
};

interface ErrorPayload {
   response: {
      data: {
         error: string
      },
      status: number
   }

};


const apiRequest = async (
   asyncFn: Promise<AxiosResponse>,
   {rejectWithValue}:RejectedWithValue,
   route?: string) => {
   try {
      const { data } = await asyncFn;
       
      if (route === "auth") {
         const token = data.token;
         const key = Config.KEY;
         await Keychain.setGenericPassword(key, token);
      }
   
      return data
   } catch (e) {
      const error = e as ErrorPayload;
     
      console.log(error.response.data)
     return rejectWithValue({ msg: error.response.data.error,  status: error.response.status });
   }
};

export { apiRequest };

