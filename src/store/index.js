import { productsArray } from "../constants/products";
import { restsArray } from "../constants/rests";
import { reactive } from "vue";

export const store = reactive({
    isOpen: false,
    rests: restsArray,
    products: productsArray,
    toggleModal(value) {
        this.isOpen = value
    }
})