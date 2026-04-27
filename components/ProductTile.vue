<template>
    <div class="product-tile">
        <RouterLink :to="`/product/${product.id}`">
            <div class="image-wrap" :style="imageStyle">
                <ProductLoader v-if="loading" />
            </div>
            <div class="product-name">{{ product.name }}</div>
            <AppRating :rating="product.rate" :count="product.ratesNumber" />
            <div class="product-price">{{ product.price }} $</div>
        </RouterLink>
    </div>
</template>

<script>
import AppRating from './AppRating.vue';
import ProductLoader from './ProductLoader.vue';
export default {
    name: "ProductTile",
    props: { product: Object },
    components: { AppRating, ProductLoader },
    data() {
        return {
            loading: true,
            imageLoaded: false,
        }
    },
    computed: {
        imageUrl() {
            return new URL(`../assets/${this.product.image}`, import.meta.url).href;
        },
        imageStyle() {
            return this.imageLoaded
                ? { backgroundImage: `url(${this.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }
                : {};
        }
    },
    mounted() {
        setTimeout(() => {
            this.loading = false;
            this.imageLoaded = true;
        }, 500 + Math.random() * 1500);
    }
}
</script>

<style scoped>
.product-tile {
    width: 200px;
    margin: 10px;
    border: 1px solid #eee;
    border-radius: 8px;
    padding: 10px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}
.image-wrap {
    width: 100%;
    height: 150px;
    position: relative;
    background-color: #f5f5f5;
    border-radius: 6px;
    margin-bottom: 8px;
}
.product-name {
    font-weight: bold;
    margin-bottom: 4px;
}
.product-price {
    color: #333;
    text-align: right;
    margin-top: 4px;
}
</style>