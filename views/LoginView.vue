<template>
    <div class="login-wrap">
        <div class="card">
            <div v-show="logged">
                <h1>Info</h1>
                <p>Pomyślnie zalogowano</p>
                <RouterLink to="/">Promotions</RouterLink>
            </div>
            <form @submit="onSubmit" v-show="!logged">
                <h1>Logowanie</h1>
                <div v-show="error" class="error">{{ error }}</div>
                <input v-model="email" placeholder="Email" />
                <input type="password" v-model="password" placeholder="Hasło" />
                <button type="submit" :disabled="disabled">Send</button>
            </form>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            email: "",
            password: "",
            error: "",
            logged: false,
        }
    },
    computed: {
        disabled() {
            return this.email.length < 5 || this.password.length < 3;
        }
    },
    methods: {
        onSubmit(e) {
            e.preventDefault();
            this.error = "";
            if (!/\S+@\S+\.\S+/.test(this.email)) {
                this.error = "nieprawidłowy format emaila";
                return;
            }
            this.$store.dispatch("LOGIN_USER", { email: this.email, password: this.password })
                .then(() => {
                    const user = this.$store.getters.GET_CURRENT_USER;
                    if (user && user.email) {
                        this.logged = true;
                        this.$router.push("/");
                    } else {
                        this.error = "niepoprawne dane logowania";
                    }
                })
                .catch(() => {
                    this.error = "niepoprawne dane logowania";
                });
        }
    }
}
</script>

<style scoped>
.login-wrap {
    display: flex;
    justify-content: center;
    padding-top: 80px;
}
.card {
    background: white;
    padding: 40px;
    border-radius: 8px;
    width: 300px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}
form {
    display: flex;
    flex-direction: column;
    gap: 15px;
}
input {
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 15px;
}
button {
    padding: 10px;
    background: #4db8ff;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 15px;
    cursor: pointer;
}
button:disabled {
    opacity: 0.5;
}
.error {
    color: red;
    border: 1px solid red;
    padding: 8px;
    border-radius: 4px;
    font-size: 14px;
}
</style>