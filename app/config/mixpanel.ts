/* eslint-disable import/no-extraneous-dependencies */
import {Mixpanel} from "mixpanel-react-native";
import Config from "react-native-config";

const trackAutomaticEvents = true
const mixpanel = new Mixpanel(Config.MIX_PANEL_TOKEN!, trackAutomaticEvents)
mixpanel.init();

export default mixpanel;