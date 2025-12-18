import { AppDispatch } from "../redux/Store";
export interface RejectValue {
    msg: string
    status: number
}


export interface forgotPinProp {
    message: string
}


export interface uploadImgProp {
    id: number,
    picture:{path:string}
}

export type AsyncThunkConfig = {
    /** return type for `thunkApi.getState` */
    state?: unknown
    /** type for `thunkApi.dispatch` */
    dispatch?: AppDispatch;
    /** type of the `extra` argument for the thunk middleware, which will be passed in as `thunkApi.extra` */
    extra?: unknown
    /** type to be passed into `rejectWithValue`'s first argument that will end up on `rejectedAction.payload` */
    rejectValue: RejectValue
    /** return type of the `serializeError` option callback */
    serializedErrorType?: unknown
    /** type to be returned from the `getPendingMeta` option callback & merged into `pendingAction.meta` */
    pendingMeta?: unknown
    /** type to be passed into the second argument of `fulfillWithValue` to finally be merged into `fulfilledAction.meta` */
    fulfilledMeta?: unknown
    /** type to be passed into the second argument of `rejectWithValue` to finally be merged into `rejectedAction.meta` */
    rejectedMeta?: unknown
  }

  export enum Status {
    idle = 'idle',
    pending = 'pending',
    success = 'success',
    failed = 'failed'
  }

export interface UpdatePasswordProp {
    current_password:string,
    new_password:string,
    retype_password:string,
}


export interface PropId {
    id: number
}

export interface PropIdSearch {
    id: number,
    search:string
}


export interface MessageProp {
    message: string 
}

export interface SearchProp {
    pageNo: number,
    searchText: string

}