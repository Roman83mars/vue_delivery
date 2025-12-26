<script setup>
import { store } from '../store/index';
import { useRoute } from 'vue-router';

const getUrl = (name) => {
    return new URL(`../assets/images/goods/${name}.png`, import.meta.url)
}
const route = useRoute();
</script>

<template>
    <section class="products">
        <div class="container">
            <div class="products-header goods-header" v-if="route.query.id">
                <h3 class="products-header--title">
                    {{ store.rests[route.query.id].title }}
                </h3>
                <div class="products-card__description-info">
                    <div class="products-card__description-info--rating">
                        <img src="../assets/images/icons/star.svg" alt="star">
                        <span>{{ store.rests[route.query.id].rating }}</span>
                    </div>
                    <div class="products-card__description-info--price">
                        От {{ store.rests[route.query.id].price }} ₽
                    </div>
                    <div class="products-card__description-info--group">
                        Пицца и суши
                    </div>
                </div>
            </div>
            <div class="products-wrapper" id="goods-container">
                <div class="products-card" v-for="product in store.products" :key="product.id">
                    <div class="products-card__image">
                        <img :src="getUrl(product.image)" :alt="`${product.image}`">
                    </div>
                    <div class="products-card__description">
                        <div class="products-card__description-row">
                            <h5 class="products-card__description--name">
                                {{ product.name }}
                            </h5>
                        </div>
                        <div class="products-card__description-row">
                            <p class="products-card__description--text">
                                {{ product.text }}
                            </p>
                        </div>
                        <div class="products-card__description-row">
                            <div class="products-card__description-controls">
                                <button class="btn btn-primary">
                                    В корзину
                                    <img src="../assets/images/icons/sh_cart.svg" alt="shopping cart">
                                </button>
                                <span class="products-card__description-controls--price">{{ product.price }} ₽</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped></style>
