import { createStore } from 'vuex'

import promotions from './promotions'
import promotion from './promotion'
import products from './products'
import user from './User'

const modules = {
    promotions,
    promotion,
    products,
    user  
}

export default createStore({
    modules,
})
