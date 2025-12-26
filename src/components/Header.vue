<template>
    <header class="header">
        <div class="container">
            <div class="header-box">
                <div class="header-logo logo">
                    <router-link to="/">
                        <img src="../assets/images/logo.png" alt="Delivery logo">
                    </router-link>
                </div>
                <div class="header-controls">
                    <button class="btn btn-primary">
                        <img src="../assets/images/icons/user.svg" alt="user">
                        <span>Войти</span>
                    </button>
                    <button class="btn btn-outline" @click="openModal()">
                        <img src="../assets/images/icons/sh_cart.svg" alt="shopping cart">
                        <span>Корзина</span>
                    </button>
                </div>
            </div>
        </div>
    </header>
</template>

<script setup>
const emit = defineEmits(['toggleModal'])
const openModal = () => emit('toggleModal')
</script>

<style scoped>
.header {
    display: flex;
    align-items: center;
    min-height: 124px;
}

.header-box {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.header-controls {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
}
</style>