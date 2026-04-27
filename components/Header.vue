<template>
    <div id="head">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/search">Search</RouterLink>
        <div class="spacer"></div>
        <RouterLink to="/register" v-show="!user">Rejestracja</RouterLink>
        <RouterLink to="/login" v-show="!user">
            Login
        </RouterLink>
        <span v-show="user">{{ user && user.email }}</span>
        <button v-show="user" @click="logout" class="btn">Logout</button>
    </div>
</template>

<script>
export default {
    computed: {
        user() {
            return this.$store.getters.GET_CURRENT_USER;
        },
        userLoading() {
            return this.$store.getters.GET_CURRENT_USER_LOADING;
        },
    },
    methods: {
        logout() {
            this.$store.dispatch("LOGOUT_USER")
                .then(() => {
                    this.$router.push("/login");
                });
        }
    }
}
</script>

<style>
#head {
    background-color: rgb(7, 7, 22);
    width: 100%;
    color: white;
    height: 50px;
    display: flex;
    align-items: center;
    padding-left: 40px;
    padding-right: 40px;
    gap: 30px;
}
#head a {
    color: rgb(228, 222, 222);
    text-decoration: none;
    font-size: 20px;
    font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
}
#head a:hover {
    color: rgb(123, 101, 101);
}
.spacer {
    flex: 1;
}
.btn {
    padding: 6px 16px;
    background: #000000;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 15px;
    cursor: pointer;
}
</style>