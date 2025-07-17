// === 아래부터 전체 교체 ===

interface Package {
  id: string;
  title: string;
  description: string;
  state: "active" | "inactive" | "draft";
  recommendReason: string;
  thumbnailUrl?: string;
  productIds: string[];
  couponIds: string[];
  category: string;
  duration: number;
  balance: number;
  deposit: number;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

type PackageCategory =
  | "FAMILY"
  | "COUPLE"
  | "SOLO"
  | "GROUP"
  | "CO-WORKER"
  | "KIDS"
  | "FRIEND"
  | "ETC";

interface Schedule {
  id: string;
  packageId: string;
  title: string;
  day: number;
  startTime: string;
  duration: number;
  type: "tour" | "pickup" | "accommodation" | "meal" | "activity" | "rest";
  description?: string;
}

interface Coupon {
  id: string;
  title: string;
  description: string;
  discount: number;
  discountType: "percentage" | "fixed";
}

interface CreatePackageRequest {
  title: string;
  description: string;
  state: "active" | "inactive" | "draft";
  recommendReason: string;
  thumbnailUrl?: string;
  productIds: string[];
  couponIds: string[];
  category: PackageCategory;
  duration: number;
  balance: number;
  deposit: number;
}

interface UpdatePackageRequest extends Partial<CreatePackageRequest> {
  id: string;
}

interface CreateScheduleRequest {
  packageId: string;
  title: string;
  day: number;
  startTime: string;
  duration: number;
  type: "tour" | "pickup" | "accommodation" | "meal" | "activity" | "rest";
  description?: string;
}

interface UpdateScheduleRequest extends Partial<CreateScheduleRequest> {
  id: string;
}

interface CreateCouponRequest {
  title: string;
  description: string;
  discount: number;
  discountType: "percentage" | "fixed";
}

interface UpdateCouponRequest extends Partial<CreateCouponRequest> {
  id: string;
}

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
