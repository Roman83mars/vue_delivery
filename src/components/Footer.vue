<template>
    <footer class="footer">
        <div class="container">
            <div class="footer-box">
                <div class="footer-logo logo">
                    <router-link to="/">
                        <img src="../assets/images/logo.png" alt="Delivery logo">
                    </router-link>
                </div>
                <div class="footer-nav">
                    <ul>
                        <li><router-link to="/rest">Ресторанам</router-link></li>
                        <li><router-link to="/rest">Курьерам</router-link></li>
                        <li><router-link to="/rest">Пресс-центр</router-link></li>
                        <li><router-link to="/rest">Контакты</router-link></li>
                    </ul>
                </div>
                <div class="footer-social">
                    <a href="#">
                        <img src="../assets/images/social/ig.svg" alt="Instagram">
                    </a>
                    <a href="#">
                        <img src="../assets/images/social/fb.svg" alt="Facebook">
                    </a>
                    <a href="#">
                        <img src="../assets/images/social/vk.svg" alt="Vkontakte">
                    </a>
                </div>
            </div>
        </div>
    </footer>
</template>

<script>
export default {

}
</script>

<style scoped>
.footer {
    display: flex;
    align-items: center;
    min-height: 156px;
    padding: 60px 0;
}

.footer-box {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 36px;
    flex-wrap: wrap;
}

.footer-nav {
    flex-grow: 1;
}

.footer-nav ul {
    display: flex;
    align-items: center;
    list-style: none;
    padding: 0;
    margin: 0;
    gap: 15px;
    flex-wrap: wrap;
}

.footer-nav ul a {
    text-decoration: none;
    color: #595959;
    font-size: 18px;
    font-weight: 400;
}

.footer-social {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 20px;
}
</style>