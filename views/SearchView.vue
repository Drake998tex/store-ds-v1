<template>
    <div class="products-list">
       <ProductTile v-for="product in (products || [])" 
       :key="product.id" 
       :product="product"
       />
    </div>
</template>

<style scoped>
.products-list {
    display: flex;
    flex-wrap: wrap;
    padding: 20px;
}
</style>
<script>
import ProductTile from '@/components/ProductTile.vue';


export default {
    created() {
        this.$store.dispatch("FETCH_PRODUCTS")
    },
    computed: {
        products() {
            return this.$store.getters.GET_PRODUCTS_LIST;
        },

    },
    components: { ProductTile },
}
</script>
