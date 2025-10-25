import {defineStore} from "pinia"
//Объявление через option-хранилище
export const useCounterStore = defineStore('counter', {
    //Хранилище
    state: () => ({count: 0, name: "Ivan"}),
    //Свойства
    getters: {
        doubleCount: (state) => state.count * 2,
    },
    //Методы
    actions: {
        increment() {
            this.count++;
        }
    }
})

//Объявление через setup-хранилище (более гибкое)
/*
export  const useCounterStoreSetup = defineStore('counter', () => {
    const count = ref(0);
    const name = ref(0);
    
    const doubleCount = computed(() => count.value * 2);

    function increment() {
        count.value++;
    }

    return {count, name, doubleCount, increment}
})
*/