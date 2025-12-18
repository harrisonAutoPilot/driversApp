import { MessageProp } from "Request/Types";


// AUTH INITIALSTATE TYPE
export interface InitialStateAuth {
    isAuthenticated: boolean;
    user: IUser;
    status: 'idle' | 'pending' | 'failed' | 'success';
    update: 'idle' | 'pending' | 'failed' | 'success';
    errors: AuthError | undefined;
    fcmTokenStatus :'idle' | 'pending' | 'failed' | 'success';
    updateMsg: MessageProp
};


// USER TYPE
export interface IUser {
    id: number,
    name: string,
    picture_url: string | null,
    phone: string,
    email: string
};


// USER TYPE
export interface CountData {
    pending_product_return_count: number,
};

export interface ProductData {
    picture_url: string | null,
};


// THE PENDING DELIVERY
export type DeliveryData = {
    id: number
    created_at: string
    total_amount: number
    ref_no: string
    latitude?: number 
    longitude?: number 
    distance?: number
    store_id?:number
    store: {
        id: number
        name: string
        address: string
    }
    pivot: {
        delivered_at: string
        status: number,
        started_at: string
        cancelled_at: string
        status_text: string
    }
    orders: DeliveryOrders[]
    user: {
        name: string
        phone: string
        agent: {
            name: string
            picture_url: string
            phone: string 
        } | null
    }

};

export type ReturnData = {
  id: number
  reason: string
  created_at: string
  updated_at: string
  deleted_at: string
  return_to_stock: number
  branch_id: number
  driver_id: number
  status: number
  transit_status: number
  store:string
  transit_status_text:string
  rejection_reason: string
  user: {
    id: number
    name: string
    email: string
    phone: string
    verification_code: string
    role: number
    user_type: string
    picture_url: string | null
    licence: string | null
    phone_verified_at: string
    password_reset_otp: string | null
    password_reset_otp_sent_at: string | null
    agent_id: number | string | null
    created_at: string
    updated_at: string
    deleted_at: string | null
    status: number
    owner_id: number | null
    hmo_access_type: string | null
    loan_limit: number
    firebase_device_key: string | null
    zoho_contact: number
    email_verified_at: string
    fines: number
    termii_contact_id: string | null
    hub_id: number | null
    region_id: number | null
    state_id: number | null
    firebase_inventory_token: string | null
    agent_line_manager_id: number | null
    agent_manager_type: string | null
    sales_canvasser_manager_type: string | null
    sales_target: number
    kashbuk_id: string | null
    balance: string
    accounting_rhl_id: number
    branch_id: number | null
    referral_code: string | null
    expected_visits: number
    terms_of_service_accepted: number
    warning_tags: string
    is_external: number
    latitude: string | null
    longitude: string | null
    hmo_id: number | null
    transaction_pin: string | null
    transaction_pin_reset_otp: string | null
    transaction_pin_reset_otp_sent_at: string | null
    hmo_percentage_discount: number
    hmo_shipping_fee: string
    deactivated_at: string | null
    marketplace_partner_id: number | null
    kyc_level: number
    eligible_for_level_two: boolean
    loyalty_monthly_target: number
    credit_facility_terms_accepted_at: string | null
    user_verified: boolean
    credit_option: any[]
    is_super_admin: boolean
    loan_balance: number
    phone_verified: boolean
    download_transaction_url: string
    average_rating: number
    total_rating_count: number
    has_business_wallet: boolean
    bvn: string | null
    is_agent_line_manager: boolean
    is_team_member: boolean
    agent_manager_type_text: string | null
    has_uploaded_kyc_info: boolean
    branch_has_barcode: boolean
    current_branch: number
    can_switch_branch: boolean
    hmo_logo: string | null
    hmo_name: string | null
    is_features_request_admin: boolean
    has_accepted_credit_facility_terms_and_conditions: boolean
    roles: any[]
  } | null
  order_group: {
    id: number
    ref_no: string
    status: number
    user_id: number
    store_id: number
    payment_method_id: number
    created_at: string
    updated_at: string
    payment_comment: string | null
    assigned_to: number | null
    order_by: string
    applied: number
    is_delivery_paid: number
    delivery_payment_confirmed_at: string | null
    delivery_payment_confirmed_by: number | null
    specify_note: number
    note: string | null
    parent_order_id: number | null
    hub_id: number | null
    held_at: string | null
    remarks: string | null
    branch_id: number
    reason: string | null
    no_of_cartons: number
    no_of_nylons: number
    user_promo_discount_id: number | null
    price_percentage_increment: number
    total_amount: number
    status_text: string
    store_has_warehouse: boolean
  } | null

  delivery_type: {
    id: number
    name: string
    price: number
    days: string[]
    cutoff_time: number
    created_at: string
    updated_at: string
    state_id: number
    percentage: number
    flat_fee_exists: boolean
    text: string
    pivot: {
      order_group_id: number
      delivery_type_id: number
      delivery_date: string
      delivery_price: number
      processing_date: string
    }
  }

  has_unresolved_orders: boolean
  assigned: string
  formatted_date: string
  delivered_by_driver: any
  driver: any
  delivered_by: any
  has_cash_and_carry: boolean
  has_is_controlled: boolean
  total_amount_without_delivery: number

  orders:ReturnOrders[]

//   orders: Array<{
//     id: number
//     quantity: number
//     product_id: number
//     price_on_purchase: string
//     order_group_id: number
//     created_at: string
//     updated_at: string
//     deleted_at: string | null
//     subproduct_id: number | null
//     resolved_at: string
//     requested_quantity: number
//     returned: number
//     cost_on_purchase: string
//     deal_id: number | null
//     deal_extra_quantity: number
//     total_cost_on_purchase: number
//     scanned: number
//     unavailable_quantity: number
//     order_group_split_id: number | null
//     total_amount: number
//     out_of_stock: boolean
//     product: {
//       id: number
//       name: string
//       description: string | null
//       product_type_id: number
//       quantity_per_pack: number
//       quantity_per_carton: number
//       pack_style: string
//       quantity_available: number
//       quantity_to_warn: number
//       max_quantity_per_sale: number
//       price_per_pack: number
//       discount_on_carton: string
//       total_quantity_sold: number
//       subcategory_id: number | null
//       category_id: number
//       created_at: string
//       updated_at: string
//       deleted_at: string | null
//       generic_name: string
//       strength: string
//       manufacturer_id: number
//       unit_cost: string
//       pack_size: string | null
//       quantity_per_roll: number
//       warehouse_shelf: string | null
//       quick_book_product_id: number
//       status: number
//       stock_count: number
//       marketplace_stock_count: number
//       min_reorder: number
//       max_quantity_days: number
//       for_chemist: number
//       cash_and_carry: number
//       tags: string
//       barcode: string | null
//       is_controlled: number
//       branch_id: number
//       use_flat_fee: number
//       warehouse_id: number
//       dispensation: number
//       unit_quantity: number
//       is_saved_item: boolean
//       shelves: any[]
//       has_notified: boolean
//       out_of_stock: boolean
//       expiry_date: string | null
//       hmo_pharm_selling_price: number
//       hmo_pharm_buying_price: number
//       price: number
//       hmo_quantity_sold: number
//       combos: any[]
//     }
//   }>

}


export type DeliveryOrders = {
    ref_no: string
    product: {
        name: string
    }
    quantity: number
    price_on_purchase: number

};

export type ReturnOrders = {
  
    id: number
    quantity: number
    product_id: number
    price_on_purchase: string
    order_group_id: number
    created_at: string
    updated_at: string
    deleted_at: string | null
    subproduct_id: number | null
    resolved_at: string
    requested_quantity: number
    returned: number
    cost_on_purchase: string
    deal_id: number | null
    deal_extra_quantity: number
    total_cost_on_purchase: number
    scanned: number
    unavailable_quantity: number
    order_group_split_id: number | null
    total_amount: number
    out_of_stock: boolean
    product: {
      id: number
      name: string
      description: string | null
      product_type_id: number
      quantity_per_pack: number
      quantity_per_carton: number
      pack_style: string
      quantity_available: number
      quantity_to_warn: number
      max_quantity_per_sale: number
      price_per_pack: number
      discount_on_carton: string
      total_quantity_sold: number
      subcategory_id: number | null
      category_id: number
      created_at: string
      updated_at: string
      deleted_at: string | null
      generic_name: string
      strength: string
      manufacturer_id: number
      unit_cost: string
      pack_size: string | null
      quantity_per_roll: number
      warehouse_shelf: string | null
      quick_book_product_id: number
      status: number
      stock_count: number
      marketplace_stock_count: number
      min_reorder: number
      max_quantity_days: number
      for_chemist: number
      cash_and_carry: number
      tags: string
      barcode: string | null
      is_controlled: number
      branch_id: number
      use_flat_fee: number
      warehouse_id: number
      dispensation: number
      unit_quantity: number
      is_saved_item: boolean
      shelves: any[]
      has_notified: boolean
      out_of_stock: boolean
      expiry_date: string | null
      hmo_pharm_selling_price: number
      hmo_pharm_buying_price: number
      price: number
      hmo_quantity_sold: number
      combos: any[]
    }
  
};


export type Delivery = {
    data: DeliveryData[]
    meta: {
        current_page: number
        last_page: number
        total: number
    }
};

export type ReturnDeliveryData = {
    store: any;
    transit_status_text: string;
    order_group: any;
    id: any;
    data: ReturnData[]
    meta: {
        current_page: number
        last_page: number
        total: number
    }
};


// Completed Delivery
export interface onGoingDeliveryType {
    data: DeliveryData[]
};


export interface InitialStateDelivery {
    delivery: Delivery;
    completedDelivery: Delivery;
    pendingDelivery: Delivery;
    onGoingDelivery: onGoingDeliveryType;
    status: 'idle' | 'pending' | 'failed' | 'success';
    errors: AuthError | undefined,
    updateCustomerStoreCordErrors: AuthError | undefined,
    pendingStatus: 'idle' | 'pending' | 'failed' | 'success';
    completedStatus: 'idle' | 'pending' | 'failed' | 'success';
    listAllDelivery: DeliveryData[]
    onGoingDeliveryStatus: 'idle' | 'pending' | 'failed' | 'success';
    cancelDeliveryStatus: 'idle' | 'pending' | 'failed' | 'success';
    startDeliveryStatus: 'idle' | 'pending' | 'failed' | 'success';
    pauseDeliveryStatus: 'idle' | 'pending' | 'failed' | 'success';
    endDeliveryStatus: 'idle' | 'pending' | 'failed' | 'success';
    cancelDeliveryData: null | string 
    startAllDeliveryStatus: 'idle' | 'pending' | 'failed' | 'success';
    startAllDeliveryData: null;
    searchAllStatus: 'idle' | 'pending' | 'failed' | 'success';
    searchAll: Delivery
    searchPendingStatus: 'idle' | 'pending' | 'failed' | 'success';
    searchPending: Delivery
    searchCompletedStatus: 'idle' | 'pending' | 'failed' | 'success';
    searchCompleted: Delivery
    searchOngoingStatus: 'idle' | 'pending' | 'failed' | 'success';
    searchOngoing: Delivery
    startMultipleDeliveryStatus: 'idle' | 'pending' | 'failed' | 'success';
    updateCustomerStoreCordStatus: 'idle' | 'pending' | 'failed' | 'success';
    updateCustomerStoreCordData: null | string;
    returnDeliveryData: ReturnDeliveryData;
    returnDeliveryStatus:  'idle' | 'pending' | 'failed' | 'success';
    returnDeliveryErrors: AuthError | undefined;
    getProductReturnCountData: CountData | null | undefined;
    viewProductImageData: ProductData | null | undefined;
    getProductReturnCountStatus : 'idle' | 'pending' | 'failed' | 'success';
    toPickUpLocationStatus : 'idle' | 'pending' | 'failed' | 'success';
    toWardHouseLocationStatus : 'idle' | 'pending' | 'failed' | 'success';
    completeProductReturnStatus : 'idle' | 'pending' | 'failed' | 'success';
    viewProductImageStatus : 'idle' | 'pending' | 'failed' | 'success';
};


// THIS IS THE TYPES DECLARATION FOR THE NOTIFICATION
export interface INotification {
    notifications: NotificationData[]
};


export interface NotificationData {
    id: number,
    description: string,
    title: string,
    created_at: string,

};


// THIS IS THE INITIAL STATE FOR THE NOTIFICATION SLICE
export interface InitialStateNotification {
    notification: INotification;
    status: 'idle' | 'pending' | 'failed' | 'success';
    errors: AuthError | undefined,

};


// THIS IS FOR THE AUTHERROR
export interface AuthError {
    msg: string;
    status: number;
};

export interface InitialStateRating {
    status: 'idle' | 'pending' | 'failed' | 'success';
    errors: AuthError | undefined,
    rating: IRating
}

export interface IRating {
    rating: number
    rated_by: number
}


