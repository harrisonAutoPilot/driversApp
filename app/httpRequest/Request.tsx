import * as Keychain from 'react-native-keychain';
import Config from "react-native-config";
import { AxiosResponse, AxiosError } from 'axios';

import { RejectValue } from "./Types";

type RejectedWithValue = {
   rejectWithValue(rejectValue: RejectValue): { payload: RejectValue }
};

const apiRequest = async (
   asyncFn: Promise<AxiosResponse>,
   { rejectWithValue }: RejectedWithValue,
   route?: string
) => {
   try {
      const response = await asyncFn;
      const data = response.data;

      // Save token if auth route
      if (route === "auth") {
         const token = data.token;
         const key = Config.KEY;
         await Keychain.setGenericPassword(key, token);
      }

      return data;
   } catch (error) {
      const axiosError = error as AxiosError;

      // 🔍 Log everything clearly
      console.log("🔥 Axios Error Message:", axiosError.message);

      if (!axiosError.response) {
         console.log("❌ No response received — network/config error", axiosError);
         return rejectWithValue({
         
            msg: axiosError.message,
            status: 0
         });
      }

      console.log("📥 Response Data:", axiosError.response.data);
      console.log("📄 Status Code:", axiosError.response.status);
         console.log("the axiosssss",axiosError);

      return rejectWithValue({
         msg: axiosError.response.data?.error || "Unknown server error",
         status: axiosError.response.status
      });
   }
};

export { apiRequest };