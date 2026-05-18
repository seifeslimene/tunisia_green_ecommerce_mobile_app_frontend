import { API_URL } from "../../utils/Config";
import { timeoutPromise } from "../../utils/Tools";
import { customFetch } from "../../utils/CustomFetch";

export const FETCH_PRODUCTS = "FETCH_PRODUCTS";
export const PRODUCT_LOADING = "PRODUCT_LOADING";
export const PRODUCT_FAILURE = "PRODUCT_FAILURE";

export const fetchProducts = () => {
  return async (dispatch) => {
    dispatch({
      type: PRODUCT_LOADING,
    });

    try {
      const response = await timeoutPromise(
        customFetch(`${API_URL}/product`, {
          method: "GET",
        }, true)
      , true);

      if (!response.ok) {
        dispatch({
          type: PRODUCT_FAILURE,
        });
        throw new Error("Something went wrong!, can't get the products");
      }

      const resData = await response.json();

      dispatch({
        type: FETCH_PRODUCTS,
        products: resData.content,
      });
    } catch (err) {
      throw err;
    }
  };
};
