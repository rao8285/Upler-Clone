import { navigationRef } from "../../App"


const getCurrentRoute = (screenName: string) => navigationRef?.current?.getCurrentRoute()?.name == screenName

export default getCurrentRoute