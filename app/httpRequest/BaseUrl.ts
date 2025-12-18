import Config from "react-native-config";
import * as Keychain from 'react-native-keychain';
import Axios from "axios";


const BaseUrl = async () => {
  let credential = await Keychain.getGenericPassword();
    credential = credential as { service: string, username: string, password: string, storage: string };
    return Axios.create({
      baseURL: Config.API_URL,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${credential.password}`,
      },
      timeout: 100000
    });

}

export default BaseUrl;