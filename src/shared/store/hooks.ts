import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch } from "@/shared/store/store";
import type { RootState } from "@/shared/store/root-reducer";

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
