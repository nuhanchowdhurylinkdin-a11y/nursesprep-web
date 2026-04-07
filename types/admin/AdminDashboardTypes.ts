export interface RecentUsers {
    id: string;
    fullName: string;
    email: string;
    avatar_url: string | null;
    status: string;
    lastActive: string | null;
}

export interface RecentUsersResponse {
    success: boolean;
    message: string;
    data: RecentUsers[];
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// total users
export interface TotalUsersData {
  message: string;
  totalUsers: number;
}

// active subscriptions
export interface ActiveSubscriptionsData {
  count: number;
}

// free + trial subscriptions
export interface FreeTrialSubscriptionsData {
  count: number;
}

// revenue
export interface RevenueData {
  revenue: number;
}

// overall pass rate
export interface OverallPassRateData {
    success : true ,
    message : string,
    data : {
        total_attempts : number,
        passed_attempts : number,
        failed_attempts : number,
        pass_rate : string
    }
} 

export interface ChartDataPoint {
  label: string;
  count: number;
}

export interface ChartDataResponse {
  success: boolean;
  message: string;
  data: ChartDataPoint[];
}

export interface RevenueOverTimePoint {
  label: string;
  revenue: number;
}

export interface RevenueOverTimeResponse {
  success: boolean;
  message: string;
  data: RevenueOverTimePoint[];
}

